/* eslint-disable */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// 1. Load CONFIG_PATH
const configPath = process.env.CONFIG_PATH || '/app/data/config.json';
let config = {};

if (fs.existsSync(configPath)) {
  try {
    config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (e) {
    console.error('Failed to parse config file:', e);
  }
}

// 1.5 Refuse to boot with a known placeholder password.
// APP_PASSWORD is optional (see README): leave it unset and the password is
// created in the browser on first launch. But a well-known placeholder left
// in the template is a real credential — reject it here, before it is ever
// hashed and adopted, instead of silently running with it.
const PLACEHOLDER_PASSWORDS = new Set(['your_secure_password', 'your_password']);
const passwordCandidates = [
  config.APP_PASSWORD,
  config.PASSWORD,
  process.env.APP_PASSWORD,
];
const placeholderValue = passwordCandidates.find(
  (value) => typeof value === 'string' && PLACEHOLDER_PASSWORDS.has(value)
);
if (placeholderValue !== undefined) {
  console.error(
    `Refusing to start: the password is set to the known placeholder value "${placeholderValue}".\n` +
      'Set APP_PASSWORD to a real password, or leave it unset to create one in the browser on first launch.'
  );
  process.exit(1);
}

// 2. Ensure AUTH_SECRET exists in config.json
if (!config.AUTH_SECRET) {
  config.AUTH_SECRET = crypto.randomBytes(32).toString('hex');
  try {
    fs.mkdirSync(path.dirname(configPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
    console.log('Generated and persisted new AUTH_SECRET in config.json');
  } catch (e) {
    console.error('Failed to write persistent config:', e);
  }
}

// 3. Export to env
process.env.AUTH_SECRET = config.AUTH_SECRET;

// 3.5 Ensure APP_PASSWORD is secure and exported
let appPassword = config.APP_PASSWORD || config.PASSWORD;
if (appPassword) {
  if (!appPassword.startsWith('scrypt:')) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(appPassword, salt, 64).toString('hex');
    appPassword = `scrypt:${salt}:${hash}`;
    config.APP_PASSWORD = appPassword;
    delete config.PASSWORD;
    try {
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
      console.log('Successfully upgraded persistent config password to secure scrypt hash.');
    } catch (e) {
      console.error('Failed to write persistent config during password migration:', e);
    }
  } else if (config.PASSWORD) {
    config.APP_PASSWORD = appPassword;
    delete config.PASSWORD;
    try {
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
    } catch (e) {}
  }
  process.env.APP_PASSWORD = appPassword;
}

if (process.env.APP_PASSWORD && !process.env.APP_PASSWORD.startsWith('scrypt:')) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(process.env.APP_PASSWORD, salt, 64).toString('hex');
  process.env.APP_PASSWORD = `scrypt:${salt}:${hash}`;
}

// 4. Run database migrations
console.log('Running database migrations...');
try {
  execSync('node node_modules/prisma/build/index.js migrate deploy --schema=prisma/schema.prisma', { stdio: 'inherit' });
} catch (error) {
  console.error('Migration failed:', error);
  process.exit(1);
}

// 4.5 Enable SQLite Write-Ahead Logging (WAL) mode
console.log('Enabling WAL mode on SQLite database...');
try {
  const dbUrl = process.env.DATABASE_URL || 'file:/app/data/production.db';
  if (dbUrl.startsWith('file:')) {
    const dbPath = dbUrl.replace(/^file:/, '').split('?')[0];
    execSync(`sqlite3 "${dbPath}" "PRAGMA journal_mode=WAL;"`, { stdio: 'inherit' });
    console.log('WAL mode enabled successfully.');
  } else {
    console.warn(`DATABASE_URL "${dbUrl}" does not start with "file:", skipping WAL mode configuration.`);
  }
} catch (error) {
  console.error('Failed to enable WAL mode:', error);
  process.exit(1);
}

// 5. Run database seed
console.log('Running database seed...');
try {
  execSync('node prisma/seed.js', { stdio: 'inherit' });
} catch (error) {
  console.error('Seeding failed:', error);
  process.exit(1);
}

// 6. Start the Next.js standalone server
console.log('Starting Next.js standalone server...');
try {
  const { spawn } = require('child_process');
  const server = spawn('node', ['server.js'], { stdio: 'inherit' });
  server.on('exit', (code) => {
    process.exit(code || 0);
  });
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}
