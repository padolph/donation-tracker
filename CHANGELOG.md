# Changelog

## [1.10.12](https://github.com/padolph/donation-tracker/compare/v1.10.11...v1.10.12) (2026-12-30)


### Bug Fixes

* explain duplicate organization names instead of showing the raw database error ([#302](https://github.com/padolph/donation-tracker/issues/302)) ([8e43ebc](https://github.com/padolph/donation-tracker/commit/8e43ebc7df2ee820265736e6eb5dd10716e34960))

## [1.10.11](https://github.com/padolph/donation-tracker/compare/v1.10.10...v1.10.11) (2026-12-15)


### Bug Fixes

* **deps:** bump semver to patched releases (alert [#143](https://github.com/padolph/donation-tracker/issues/143)) ([#297](https://github.com/padolph/donation-tracker/issues/297)) ([7765c03](https://github.com/padolph/donation-tracker/commit/7765c0369c5a275baa0842bcb880965118bb3df7))

## [1.10.10](https://github.com/padolph/donation-tracker/compare/v1.10.9...v1.10.10) (2026-12-15)


### Bug Fixes

* **sync:** compare ITEMS line items as a multiset and surface skipped count ([3f0d5c9](https://github.com/padolph/donation-tracker/commit/3f0d5c9304240daaa39925dbb70808ce0ffe9363))
* **sync:** compare ITEMS line items as a multiset and surface skipped count ([b0e9b60](https://github.com/padolph/donation-tracker/commit/b0e9b60592c8b537d95655bbf343b50a3aaaf5c0))

## [1.10.9](https://github.com/padolph/donation-tracker/compare/v1.10.8...v1.10.9) (2026-12-15)


### Bug Fixes

* mark receipt images as private to prevent shared caching ([57b23e7](https://github.com/padolph/donation-tracker/commit/57b23e7d0061babc3470918f0537132e4ef7dc83))
* mark receipt images as private to prevent shared caching ([5a0c523](https://github.com/padolph/donation-tracker/commit/5a0c523a8ac5b82845f462edb908c57cfb1b34de))

## [1.10.8](https://github.com/padolph/donation-tracker/compare/v1.10.7...v1.10.8) (2026-12-14)


### Bug Fixes

* use constant-time comparison for password hash verification ([865b3d1](https://github.com/padolph/donation-tracker/commit/865b3d1b02cbf27dcf2c5f54471d5cdf8a67c194))
* use constant-time comparison for password hash verification ([b9bb117](https://github.com/padolph/donation-tracker/commit/b9bb1176f94f4f33ef20ef990bd92d73aa5e97dc))

## [1.10.7](https://github.com/padolph/donation-tracker/compare/v1.10.6...v1.10.7) (2026-12-14)


### Bug Fixes

* refuse to start when APP_PASSWORD is a known placeholder ([7af8946](https://github.com/padolph/donation-tracker/commit/7af8946fedb3bd005f155af7bfcd3a43923a6307))
* refuse to start when APP_PASSWORD is a known placeholder ([0845e80](https://github.com/padolph/donation-tracker/commit/0845e80731ec48ce30f106dfe369578b5f577b7e))

## [1.10.6](https://github.com/padolph/donation-tracker/compare/v1.10.5...v1.10.6) (2026-12-14)


### Bug Fixes

* fail closed on missing AUTH_SECRET ([f2fddd7](https://github.com/padolph/donation-tracker/commit/f2fddd784ccaf992a784a8d302eb102f493a0a4b))
* fail closed on missing AUTH_SECRET ([8a00f11](https://github.com/padolph/donation-tracker/commit/8a00f114f56d709176d61f5cbb0fc29e1256e756))

## [1.10.5](https://github.com/padolph/donation-tracker/compare/v1.10.4...v1.10.5) (2026-12-14)


### Bug Fixes

* accept valid non-UNC attachment paths in validation ([41613a6](https://github.com/padolph/donation-tracker/commit/41613a6f7051d63bb19dd20fb2d79cddbbab2199))
* add route-level auth check to photos API ([1dd002b](https://github.com/padolph/donation-tracker/commit/1dd002bf28d4df459fd802dc8a408137dabe6d10))
* add route-level auth check to photos API ([efadd4b](https://github.com/padolph/donation-tracker/commit/efadd4b4f3b2d74ee4f3ea271bdea99c382b4b72))
* contain attachment paths within the photos route ([3cd4ac2](https://github.com/padolph/donation-tracker/commit/3cd4ac2c1f660b8530148295cd6cfec512876253))
* contain attachment paths within the photos route ([74b78e2](https://github.com/padolph/donation-tracker/commit/74b78e25bb8d2a6057cd0398209c39f35483bea0))
* validate attachment paths at write time ([bc4bea1](https://github.com/padolph/donation-tracker/commit/bc4bea1a5a11e4279c5af7eaf306e417af81f825))
* validate attachment paths at write time ([dcf60ad](https://github.com/padolph/donation-tracker/commit/dcf60ad94cc8086ab1962fe3b7f688f3a55c63ff))

## [1.10.4](https://github.com/padolph/donation-tracker/compare/v1.10.3...v1.10.4) (2026-12-04)


### Bug Fixes

* **deps:** patch tar, minimatch, glob and ws advisories ([#272](https://github.com/padolph/donation-tracker/issues/272)) ([fed2601](https://github.com/padolph/donation-tracker/commit/fed260193aa9d788814fb0108fcc263cbc8021a2))

## [1.10.3](https://github.com/padolph/donation-tracker/compare/v1.10.2...v1.10.3) (2026-11-06)


### Bug Fixes

* **deps:** bump zod and joi to patched versions ([#264](https://github.com/padolph/donation-tracker/issues/264)) ([c1b5a8c](https://github.com/padolph/donation-tracker/commit/c1b5a8c74b1b2a00c80c6a072dbe6fe3b2ae7347))
* **deps:** override minimatch to ^11.0.1 ([#266](https://github.com/padolph/donation-tracker/issues/266)) ([e0e8668](https://github.com/padolph/donation-tracker/commit/e0e8668db5eb97fc371feb3fd3dde22646efc7d5))

## [1.10.2](https://github.com/padolph/donation-tracker/compare/v1.10.1...v1.10.2) (2026-10-09)


### Bug Fixes

* **deps:** override global-agent to 4.1.3 to drop sprintf-js ([#252](https://github.com/padolph/donation-tracker/issues/252)) ([5160d78](https://github.com/padolph/donation-tracker/commit/5160d78a3654c7354cdd9a8eb5bd47ff98b04fec))

## [1.10.1](https://github.com/padolph/donation-tracker/compare/v1.10.0...v1.10.1) (2026-10-09)


### Bug Fixes

* **deps:** bump fast-uri override to 3.1.8 ([6c095be](https://github.com/padolph/donation-tracker/commit/6c095be4d4fcdbce6da540f7af65e986b31275b5))
* **deps:** bump fast-uri override to 3.1.8 ([e6049e7](https://github.com/padolph/donation-tracker/commit/e6049e733e650c7a807f5573bb54179ffdce70cd))

## [1.10.0](https://github.com/padolph/donation-tracker/compare/v1.9.9...v1.10.0) (2026-10-09)


### Features

* **catalog:** import item values from a CSV file ([215069a](https://github.com/padolph/donation-tracker/commit/215069a92ef0f2094cb4db8983672da28609f4ff))
* **catalog:** server actions to export, preview and import item values ([4df3874](https://github.com/padolph/donation-tracker/commit/4df387494022a8a40740cdc524e538da6a4e89f6)), closes [#199](https://github.com/padolph/donation-tracker/issues/199)
* **catalog:** shared item value CSV parser and updater; seed only adds missing items ([28524e7](https://github.com/padolph/donation-tracker/commit/28524e73ae4fea67f612f3637270aa34d279746f)), closes [#199](https://github.com/padolph/donation-tracker/issues/199)
* **settings:** item value catalog section to download, preview and import values ([4ff5ab5](https://github.com/padolph/donation-tracker/commit/4ff5ab526986469649435490a203dd060cd58651))
* **tax:** apply OBBBA 35% benefit cap for the 37% bracket ([acf4ad4](https://github.com/padolph/donation-tracker/commit/acf4ad4eb1cc8cf33f2b34738df07755e14c60b8))
* **tax:** apply the OBBBA 35% benefit cap for the 37% bracket ([da54464](https://github.com/padolph/donation-tracker/commit/da544644466d000f2f2af59aa2ac36c7acfd491e))


### Bug Fixes

* **auth:** require a logged-in session in every server action ([4352240](https://github.com/padolph/donation-tracker/commit/43522404d6cd76a4a5d72eb447891ac8c18d6cb6))
* **auth:** require a logged-in session in every server action ([211de4d](https://github.com/padolph/donation-tracker/commit/211de4da20bfd8aed0fced72c94135c7eb5475be))
* **build:** seed desktop database at prisma/production.db on every OS ([ecfb2ae](https://github.com/padolph/donation-tracker/commit/ecfb2aef9157cc1dd71482a2a068bab2fbb4c007))
* **build:** seed desktop database at prisma/production.db on every OS ([b89b9c6](https://github.com/padolph/donation-tracker/commit/b89b9c6545baad60888a4cb87a55b8139a9f3ed8)), closes [#241](https://github.com/padolph/donation-tracker/issues/241)
* **photos:** limit photo uploads to 10MB JPG, PNG or PDF ([d304865](https://github.com/padolph/donation-tracker/commit/d30486596848bfb8112393a78b9b4e18d9c595b7))
* **photos:** limit photo uploads to 10MB JPG, PNG or PDF ([18483c2](https://github.com/padolph/donation-tracker/commit/18483c282b61714d5b51a491c06c87ae0a917d31))
* **tax:** apply OBBBA rules to 2026 and later and cap savings at the AGI ceilings ([3fae1ea](https://github.com/padolph/donation-tracker/commit/3fae1ea1982310519ed6265657465f5308137fff)), closes [#240](https://github.com/padolph/donation-tracker/issues/240)
* **tax:** OBBBA rules for 2026+, capped savings, and getting-started guide sync ([ef27b7a](https://github.com/padolph/donation-tracker/commit/ef27b7a1c04ecc20e8066cde9cf827a44d1b0937))

## [1.9.9](https://github.com/padolph/donation-tracker/compare/v1.9.8...v1.9.9) (2026-10-05)


### Bug Fixes

* **security:** override http-cache-semantics to 4.3.0 to resolve GHSA-ch52-4w7c-c8xp ([09ec77e](https://github.com/padolph/donation-tracker/commit/09ec77ead2e879857b75fa44ccbb07f80e47cf96))
* **security:** override http-cache-semantics to 4.3.0 to resolve GHSA-ch52-4w7c-c8xp ([642d3a8](https://github.com/padolph/donation-tracker/commit/642d3a8ee84b1c4a6cd222d4e44807156bd03137))

## [1.9.8](https://github.com/padolph/donation-tracker/compare/v1.9.7...v1.9.8) (2026-09-11)


### Bug Fixes

* **security:** resolve adm-zip, js-yaml, and sharp dependabot alerts ([0523163](https://github.com/padolph/donation-tracker/commit/05231639033be98c3038ee317ce540e65138a128))
* **security:** resolve adm-zip, js-yaml, and sharp dependabot alerts ([d4b7910](https://github.com/padolph/donation-tracker/commit/d4b791023a0e2ed9988bf1d20307c0db7e73b1a5))

## [1.9.7](https://github.com/padolph/donation-tracker/compare/v1.9.6...v1.9.7) (2026-09-04)


### Bug Fixes

* force release to pick up dependency updates ([88d20bc](https://github.com/padolph/donation-tracker/commit/88d20bc1104096cee5b6a2185efad8c595b2141a))
* force release to pick up dependency updates ([cdb550c](https://github.com/padolph/donation-tracker/commit/cdb550c9aa1deb8498b3c8410cd497e22c407e81))

## [1.9.6](https://github.com/padolph/donation-tracker/compare/v1.9.5...v1.9.6) (2026-08-16)


### Bug Fixes

* **security:** updated js-yaml, nanoid, and brace-expansion dependencies ([f2d27e4](https://github.com/padolph/donation-tracker/commit/f2d27e483934160a07578cfe4ff4d602df474f48))
* **security:** updated js-yaml, nanoid, and brace-expansion deps ([33567d0](https://github.com/padolph/donation-tracker/commit/33567d01b72d64b1f7ee26d8cd4778de1c2f8617))

## [1.9.5](https://github.com/padolph/donation-tracker/compare/v1.9.4...v1.9.5) (2026-08-02)


### Bug Fixes

* 198 desktop build break after dependency update ([1f58b1a](https://github.com/padolph/donation-tracker/commit/1f58b1a077aa0f67e16e6f998fb3cc1337bcedab))
* **auth:** auto-generate and persist AUTH_SECRET when missing ([8f8af08](https://github.com/padolph/donation-tracker/commit/8f8af081306e2dc6c75cfdd649570d795e939943))
* **desktop:** include prisma in dependencies for packaged desktop migrations ([ed3bffb](https://github.com/padolph/donation-tracker/commit/ed3bffb7b95b6c7fd0120aca40cbfcfd9d18b8c0))
* **sidebar:** resolve JSON default export import warning in Sidebar ([21479fb](https://github.com/padolph/donation-tracker/commit/21479fb85be39c1e9cb7556bada581e65ee14513))

## [1.9.4](https://github.com/padolph/donation-tracker/compare/v1.9.3...v1.9.4) (2026-07-28)


### Bug Fixes

* **deps:** override vulnerable transitive dependencies to resolve security advisories ([52c7109](https://github.com/padolph/donation-tracker/commit/52c71096ace4b7be6a1a4d98af7555113f15ddbe))
* **deps:** override vulnerable transitive dependencies to resolve security advisories ([35f79d1](https://github.com/padolph/donation-tracker/commit/35f79d18eeb8dd8eb4318c1b99432d56a57681de))

## [1.9.3](https://github.com/padolph/donation-tracker/compare/v1.9.2...v1.9.3) (2026-07-20)


### Bug Fixes

* **sync:** fix mileage donation export/import and organization totals ([#191](https://github.com/padolph/donation-tracker/issues/191)) ([3672421](https://github.com/padolph/donation-tracker/commit/3672421bef5c11be341e1564a48606c50b89201d))
* **sync:** fix mileage donation export/import and organization totals ([#191](https://github.com/padolph/donation-tracker/issues/191)) ([1e10212](https://github.com/padolph/donation-tracker/commit/1e102121ebf4eb95085778d9aecc442d61535806))

## [1.9.2](https://github.com/padolph/donation-tracker/compare/v1.9.1...v1.9.2) (2026-07-14)


### Bug Fixes

* 187 Fix/mobile camera oom ([fd9ab47](https://github.com/padolph/donation-tracker/commit/fd9ab473655034404a77459d49d2290fd3c0429c))
* **desktop:** run prisma migrations programmatically on startup in packaged mode ([cbca555](https://github.com/padolph/donation-tracker/commit/cbca555e312e8c12a36dfd241f8b2c7d8d6c1a4f))
* **desktop:** run prisma migrations programmatically on startup in packaged mode ([ed1c108](https://github.com/padolph/donation-tracker/commit/ed1c1081703a0f77ae1f6221ce30a0913d3bd3b5))
* **mobile:** resolve camera hang and OOM via client-side compression and form persistence ([bb64347](https://github.com/padolph/donation-tracker/commit/bb6434796408fe2d0ebd3958e32d561f67134ffc))
* **mobile:** resolve implicit any errors in page.test.tsx ([f149040](https://github.com/padolph/donation-tracker/commit/f1490407c733b12216420a28f8128470c6c0c407))
* **mobile:** resolve security object injection sink warnings in DonationBuilder ([cfd57e5](https://github.com/padolph/donation-tracker/commit/cfd57e52c3f77bb243524dc5da3e32952fd65c41))
* **ui:** 182 select all text on focus for numeric input fields ([500fb0b](https://github.com/padolph/donation-tracker/commit/500fb0b2c0f94b943d3daa847c1b338244c6d7f6))
* **ui:** 185 support editing and deleting individual items within an item donation ([a86b2c8](https://github.com/padolph/donation-tracker/commit/a86b2c8a5924e4b5736ec657df549a931351f448))
* **ui:** select all text on focus for numeric input fields ([77f136d](https://github.com/padolph/donation-tracker/commit/77f136d70349d7fafb87b62d3b6df21293a1e281))
* **ui:** support editing and deleting individual items within an item donation ([1b2b727](https://github.com/padolph/donation-tracker/commit/1b2b7276a402b06fdc8bb4797c07efa3a1d65f12))

## [1.9.1](https://github.com/padolph/donation-tracker/compare/v1.9.0...v1.9.1) (2026-07-09)


### Bug Fixes

* resolve all ESLint warnings and errors ([4dbfda4](https://github.com/padolph/donation-tracker/commit/4dbfda4a136e815b544423dea501888730cfb06e))
* resolve all ESLint warnings and errors ([e8ffb4e](https://github.com/padolph/donation-tracker/commit/e8ffb4e9b62da749bbca189928191405f1178b4d))

## [1.9.0](https://github.com/padolph/donation-tracker/compare/v1.8.1...v1.9.0) (2026-07-09)


### Features

* 173 implement volunteer mileage donation type ([1788942](https://github.com/padolph/donation-tracker/commit/17889428a544e015aec9a329da55b4194455d1ee))
* implement volunteer mileage donation type and resolve jest open handles ([8301e06](https://github.com/padolph/donation-tracker/commit/8301e06e7530ace0ab511c587bd36d721ad1c48e))


### Bug Fixes

* **lint:** fix react-hooks set-state-in-effect and typescript any eslint errors ([aaab985](https://github.com/padolph/donation-tracker/commit/aaab985a8a6b195e166f22cb14528ff53b879562))

## [1.8.1](https://github.com/padolph/donation-tracker/compare/donation-tracker-v1.8.0...donation-tracker-v1.8.1) (2026-07-01)


### Bug Fixes

* Merge pull request [#162](https://github.com/padolph/donation-tracker/issues/162) from padolph/fix/rename-rolling-tag ([5a51cb3](https://github.com/padolph/donation-tracker/commit/5a51cb3576ac0fdcdd64b906f0ee8be2397fc70f))
* rename rolling pre-release tag to rolling ([5a51cb3](https://github.com/padolph/donation-tracker/commit/5a51cb3576ac0fdcdd64b906f0ee8be2397fc70f))

## [1.8.0](https://github.com/padolph/donation-tracker/compare/donation-tracker-v1.7.0...donation-tracker-v1.8.0) (2026-07-01)


### Features

* 133 add separate export/import page and remove data sync from settings ([23a6a70](https://github.com/padolph/donation-tracker/commit/23a6a70d2f3f599377f3734db1df8389b0e31742)), closes [#133](https://github.com/padolph/donation-tracker/issues/133)
* 75 feat add export import feature ([cb84677](https://github.com/padolph/donation-tracker/commit/cb84677a9f312be3b047734fbe4082d5175b371b)), closes [#75](https://github.com/padolph/donation-tracker/issues/75)
* add hierarchical browse feature for item selection ([5617b1f](https://github.com/padolph/donation-tracker/commit/5617b1f64384100d7de5ec833d1892bc65e7cc7f))
* add hierarchical browse feature for item selection ([67f0f5f](https://github.com/padolph/donation-tracker/commit/67f0f5fcee8f6efc11ff48d85aa556b7ed775472))
* add icons for packaged app ([74cf5fe](https://github.com/padolph/donation-tracker/commit/74cf5febb2f96fc8b6039129e4e2beecc6ac212a))
* add icons for packaged app ([3286bcd](https://github.com/padolph/donation-tracker/commit/3286bcd03086aeea41bb5293eddb0eec12f91741))
* add image overlay for donation attachments in ledger ([62f35e2](https://github.com/padolph/donation-tracker/commit/62f35e222aca61a6b4fcf4d72b409d206fd06638))
* add PDF support to donation attachment overlay ([adc6ddf](https://github.com/padolph/donation-tracker/commit/adc6ddf881b688ebd171d2c6f241e284c6830fec))
* add read-only display of image storage path to settings page ([b6f75e2](https://github.com/padolph/donation-tracker/commit/b6f75e24095384cd500fd4f2041bcd2a46375c1a))
* add read-only display of image storage path to settings page ([7a1338a](https://github.com/padolph/donation-tracker/commit/7a1338ac81f4ce3f84ccda91e8d15d1ebac9cfd9))
* add separate export/import page and remove data sync from settings ([c7bd347](https://github.com/padolph/donation-tracker/commit/c7bd347be0a2d43c684dce5612555761a9f57bfe))
* **auth:** add first-run setup wizard for app password ([fea4208](https://github.com/padolph/donation-tracker/commit/fea4208fcb7738c595e4b4add8ad7627691915de))
* **auth:** implement secure scrypt password hashing and auto-migration ([d009f9b](https://github.com/padolph/donation-tracker/commit/d009f9b600f507693bdce733956abcf07ca1b305))
* complete User Story [#1](https://github.com/padolph/donation-tracker/issues/1) with UI overhaul and server config fixes ([dcaaf4f](https://github.com/padolph/donation-tracker/commit/dcaaf4f5549dad16ec4404fcb9cb0bc359eff242))
* configure prisma and initialize sqlite database ([749cccd](https://github.com/padolph/donation-tracker/commit/749cccdba39f99abf7df0dc906965a4c5a595392))
* **dashboard:** generalize AGI floor description to be year-independent ([c8b8e90](https://github.com/padolph/donation-tracker/commit/c8b8e90b7fc097bd7c4eafceee383124d7f33faf))
* **dashboard:** show helper text and progress bar before AGI floor is met ([a00fd2a](https://github.com/padolph/donation-tracker/commit/a00fd2acd1cd9a723c4ea89c8ac97bebe04068b6))
* **desktop:** resolve custom icon on Linux/ChromeOS and in sidebar ([f3884c9](https://github.com/padolph/donation-tracker/commit/f3884c98cf2d89f9c434e2e71d966a87fa9e48e2))
* display read-only database path on settings page and add ANTIGRAVITY.md ([9d9a3ea](https://github.com/padolph/donation-tracker/commit/9d9a3ea0735969626dceacf78342ddbdc9501c3f))
* display read-only database path on settings page and add ANTIGRVITY.md ([f1d3580](https://github.com/padolph/donation-tracker/commit/f1d35804afb55c743df514eb30b788ef8e9de982))
* **donations:** add dedicated donation details subview page and remove inline expansion ([ed754ff](https://github.com/padolph/donation-tracker/commit/ed754ff90c03d624420077e6f7f8e311df8b1b57))
* **donations:** relocate edit donation action from ledger table to details subview page ([320a2a3](https://github.com/padolph/donation-tracker/commit/320a2a39b3a34590a7862555361ff7eb1f7687ff))
* **electron:** handle production environment variables and dynamic database path ([5c42ca0](https://github.com/padolph/donation-tracker/commit/5c42ca0afb88e2c80bede1442cd4273172ae23cf))
* **electron:** handle production environment variables and dynamic database path ([0523adb](https://github.com/padolph/donation-tracker/commit/0523adbef9c5c25cfe2b44473b49dcc0d1c49d67))
* Force release again ([03bad30](https://github.com/padolph/donation-tracker/commit/03bad30a01feb654eb04b21eb1b56a2b3915e9a8))
* implement 2026 OBBBA tax savings compliance engine ([4e5846e](https://github.com/padolph/donation-tracker/commit/4e5846eaa6dcc4136dfedfdaef1647156001a3aa))
* implement 2026 OBBBA tax savings compliance engine ([9d4fc22](https://github.com/padolph/donation-tracker/commit/9d4fc22b56caa656059b227a57411cde81598607))
* implement annual tax reporting dashboard and archival export ([b4955cd](https://github.com/padolph/donation-tracker/commit/b4955cd911e2af7105f5329394a5d8cca414f5e7))
* implement annual tax reporting dashboard and archival export ([601e73c](https://github.com/padolph/donation-tracker/commit/601e73ca86b20363b282835ba7b507cb10d95f74))
* implement Electron wrapper with production readiness fixes ([6f8801c](https://github.com/padolph/donation-tracker/commit/6f8801cdc97c2fee400308b88e85c278022bd2a4))
* implement Electron wrapper with production readiness fixes ([e916e3b](https://github.com/padolph/donation-tracker/commit/e916e3b4e1817bfc01f9fc162df2903e30fd4841))
* implement password protection via NextAuth.js ([bcee749](https://github.com/padolph/donation-tracker/commit/bcee7496458524b2961e7ce6a94deddb48f545d9))
* implement sync package export and import with UI and unit tests ([5900d65](https://github.com/padolph/donation-tracker/commit/5900d655d0c7d13e1e213ad0e7805e6ce67d1214))
* implement User Story [#2](https://github.com/padolph/donation-tracker/issues/2) for cash and asset donations ([20cc9d4](https://github.com/padolph/donation-tracker/commit/20cc9d46e7a088ce9f952a278b610ccc3cd54b04))
* implement User Story [#3](https://github.com/padolph/donation-tracker/issues/3) (Organization Management) and fix item search ([ab21b25](https://github.com/padolph/donation-tracker/commit/ab21b2530056eaa3ef92675047a7c9f53bf2807d))
* implement User Story [#3](https://github.com/padolph/donation-tracker/issues/3) (Organization Management) and fix item search ([deaddd4](https://github.com/padolph/donation-tracker/commit/deaddd4cd184f0fbef292ea815ba7de63bd10e1d))
* implement User Story [#4](https://github.com/padolph/donation-tracker/issues/4) Donation Ledger & Browsing with edit and delete capabilities ([65c478f](https://github.com/padolph/donation-tracker/commit/65c478f9bdac28be00485e7cb32d41153296d08d))
* implement User Story [#4](https://github.com/padolph/donation-tracker/issues/4) Donation Ledger & Browsing with edit and delete capabilities ([7724182](https://github.com/padolph/donation-tracker/commit/7724182e58407eb1a07ee5dc2fc8221f1cf67a9c))
* implement User Story [#5](https://github.com/padolph/donation-tracker/issues/5) Dashboard & Year Summaries ([4bf9cbc](https://github.com/padolph/donation-tracker/commit/4bf9cbc399cb4963413519ebf1ec47f8b7afc2de))
* **linux:** minimize window chrome by hiding default menu bar ([00ee88b](https://github.com/padolph/donation-tracker/commit/00ee88ba42f562a4bd276be93eb0a6004dbf79ac))
* populated initial db, added user stories, more AI config ([9b12643](https://github.com/padolph/donation-tracker/commit/9b126439464052bfde5f9d585182552c3cb3fa1b))
* remove nonfunctional Dashboard and Sidebar cards ([839960b](https://github.com/padolph/donation-tracker/commit/839960be09c8f04a4ea6702b331d1ce3eec3885b))
* remove nonfunctional Dashboard and Sidebar cards ([4f8e1ae](https://github.com/padolph/donation-tracker/commit/4f8e1ae304eadcaa42456b7fa4ca8436a49386e4))
* secure password hashing ([803cabf](https://github.com/padolph/donation-tracker/commit/803cabf7f255c48eebaf8dc8aaf980cf8dea5885))
* show application version at bottom of sidebar ([#84](https://github.com/padolph/donation-tracker/issues/84)) ([8a140a4](https://github.com/padolph/donation-tracker/commit/8a140a49b2fcfe5c12a11f97555453c57512ca6a))


### Bug Fixes

* 122 bug configure sqlite to utilize write ahead logging wal mode for docker environment ([f8e14f1](https://github.com/padolph/donation-tracker/commit/f8e14f15eef432401ee424b040910dc65a8f46c3)), closes [#122](https://github.com/padolph/donation-tracker/issues/122)
* 123 prevent leading zero when editing Settings numeric inputs ([e487695](https://github.com/padolph/donation-tracker/commit/e4876953b8eecec6b0b1ce8b2598ef838edac91c)), closes [#123](https://github.com/padolph/donation-tracker/issues/123)
* 125 bug editing donation date records incorrect date ([121007e](https://github.com/padolph/donation-tracker/commit/121007e48e499eb5f93e422d341bc528867b6359)), closes [#125](https://github.com/padolph/donation-tracker/issues/125)
* 131 bug fix dependency security vulnerabilities found by dependabot ([b51734d](https://github.com/padolph/donation-tracker/commit/b51734da2f8f30625396cd136ca81116c2298615))
* 85 resolve startup app icon unpacking race condition ([aabe14f](https://github.com/padolph/donation-tracker/commit/aabe14ff6ea60f9563e1fcdb766010d057105185))
* **actions:** clean up associated photo files when a donation is deleted ([fefecd0](https://github.com/padolph/donation-tracker/commit/fefecd0d70b14f5c8e3c314b552e4d6719ce3564))
* **actions:** clean up associated photo files when a donation is deleted ([565ec4e](https://github.com/padolph/donation-tracker/commit/565ec4e5011dd2bc8a9e5b5ef52eea6037c6137e))
* add image loading retry mechanism for sidebar app icon ([#85](https://github.com/padolph/donation-tracker/issues/85)) ([e8c08f2](https://github.com/padolph/donation-tracker/commit/e8c08f24b6634eaf288e98a32231592070b8f444))
* add image loading retry mechanism for sidebar app icon ([#85](https://github.com/padolph/donation-tracker/issues/85)) ([60a487c](https://github.com/padolph/donation-tracker/commit/60a487c5a5f1e048a97dfbf6041f1b0d591748c1))
* **auth:** prevent generic PASSWORD environment variables from overriding setup wizard detection ([5cf2e46](https://github.com/padolph/donation-tracker/commit/5cf2e464dc601c2bb08ab5cab62dd3f234ad61eb))
* **auth:** resolve ESLint warnings in setup wizard actions and tests ([331a75d](https://github.com/padolph/donation-tracker/commit/331a75da5d7d1f06741d5b8565938d038649dd9d))
* **build:** resolve path mismatch and stale Prisma client in desktop:build ([a0ebff7](https://github.com/padolph/donation-tracker/commit/a0ebff7668654783c8bbf915ed1b207723f548b7))
* **ci:** configure release-please to use draft releases ([0cda83d](https://github.com/padolph/donation-tracker/commit/0cda83d36abc9225c71359cccb02d8a574c84d93))
* **ci:** rebuild electron native modules for linux and align prisma binary targets ([89613e7](https://github.com/padolph/donation-tracker/commit/89613e76784ca105df4a7302bfa85570ec4f28ab))
* **ci:** rebuild electron native modules for linux and align prisma binary targets ([cc0194c](https://github.com/padolph/donation-tracker/commit/cc0194c319f4cfcb41ee674b0339fadbb7df81ad))
* **ci:** remove npm_config_build_from_source to prevent sharp build failure ([7ffa4a4](https://github.com/padolph/donation-tracker/commit/7ffa4a48d3ddba087a8831f3c8dcd38371e2ccf9))
* **ci:** target both x64 and arm64 architectures on macOS ([87352f2](https://github.com/padolph/donation-tracker/commit/87352f23cf3094e5e55541c9ffdb32276a2628ad))
* **ci:** target both x64 and arm64 architectures on macOS ([55120e8](https://github.com/padolph/donation-tracker/commit/55120e8aa802bb86e4ba7ade5e03f0a99409096e))
* **ci:** use absolute database path for production seeding in github workflow ([f4bfe14](https://github.com/padolph/donation-tracker/commit/f4bfe1440a6a22c3782d48f54a967ad7a166abc0))
* configure sqlite to utilize write-ahead logging (wal) mode for docker ([3126725](https://github.com/padolph/donation-tracker/commit/3126725b1bbbbcc0929af9e853f241233204648a))
* **deps:** override postcss to resolve moderate security vulnerability ([8ca37e8](https://github.com/padolph/donation-tracker/commit/8ca37e8ce453892c473cdceef59bd9d488f3d3f2))
* **deps:** resolve additional @babel/core and ws security audit vulnerabilities ([351c31d](https://github.com/padolph/donation-tracker/commit/351c31dd68797199382278e779594feaa1612cda))
* **deps:** resolve undici, js-yaml, and babel security vulnerabilities ([efbe294](https://github.com/padolph/donation-tracker/commit/efbe29463c658ab630165dc7682d72296a6e2974))
* **desktop:** exclude tests from electron compiler in tsconfig ([72f8d98](https://github.com/padolph/donation-tracker/commit/72f8d98e239a4923f563480a2476ff9f2fe79ddf))
* **desktop:** unpack public assets in ASAR for next server to access them ([eca8a90](https://github.com/padolph/donation-tracker/commit/eca8a90b5a7f3138477d3d25e14fe43b632e1154))
* docker prisma debug dependency ([8f9136b](https://github.com/padolph/donation-tracker/commit/8f9136b9343c85a66940d4258685822759c0ceb7))
* **docker:** configure AUTH_TRUST_HOST by default in Docker container ([2adb327](https://github.com/padolph/donation-tracker/commit/2adb3277257249519c7d279da39eec18b3204a8f))
* **docker:** configure AUTH_TRUST_HOST by default in Docker container ([b69da51](https://github.com/padolph/donation-tracker/commit/b69da5125de07fdbdabb456ea5d2f31da82f4d0c))
* **docker:** copy the entire [@prisma](https://github.com/prisma) directory to support all prisma cli dependencies ([8023194](https://github.com/padolph/donation-tracker/commit/8023194e2d8f22b2d8884c4feb7113ab17bd099e))
* **docker:** generate and load AUTH_SECRET from config.json at runtime ([8bea8d7](https://github.com/padolph/donation-tracker/commit/8bea8d744e7ecffc9ea166f20841d9af6caea20a))
* **docker:** install openssl and use production.db in container environment ([46d6f3c](https://github.com/padolph/donation-tracker/commit/46d6f3ce5fecabb67c79558dfc8ab45c90095ca4))
* **docker:** skip postinstall scripts in deps stage via ignore-scripts ([2910d00](https://github.com/padolph/donation-tracker/commit/2910d006c8fe706773396f8a01de4abf390d1e60))
* **docker:** use npm install with legacy-peer-deps to fix alpine compile failure ([e7d8d0e](https://github.com/padolph/donation-tracker/commit/e7d8d0ee829323c8d5daf812a43e998bc3a48b40))
* **donations:** restrict condition dropdown to High and Medium and resolve relative database path mismatch ([1a0d191](https://github.com/padolph/donation-tracker/commit/1a0d19166e0ea3b6a3f4d2008d4b92b09717962b)), closes [#83](https://github.com/padolph/donation-tracker/issues/83)
* **donations:** restrict condition dropdown to High and Medium and resolve relative database path mismatch ([e8dfae2](https://github.com/padolph/donation-tracker/commit/e8dfae25e68fcdbd61c8e2b58f4cf75f0eec04e8))
* **electron:** assign DATABASE_URL to process.env before Next.js initialization ([ca492f2](https://github.com/padolph/donation-tracker/commit/ca492f2f2b0859ea9af7b3251499649479d6333d))
* **electron:** assign DATABASE_URL to process.env before Next.js initialization ([1e06905](https://github.com/padolph/donation-tracker/commit/1e06905e8f1a51bf33614bdc58567f12eccf309c))
* enforce string-level includes and indexOf sanitizer inline to satisfy CodeQL tracking ([269df10](https://github.com/padolph/donation-tracker/commit/269df100840f275e1d5260e4de9831cfa6069b18))
* enforce utc formatting for donation dates to prevent timezone shifting ([ad13c7c](https://github.com/padolph/donation-tracker/commit/ad13c7c698867a952819713b3f141f1c026fb597))
* harmonize path traversal startsWith check using path.sep separator ([576ee18](https://github.com/padolph/donation-tracker/commit/576ee18a7203f6ae64ea53feac5a66dedd8fc467))
* implement cascading AGI limits and add remaining room UI lines ([55e3ad7](https://github.com/padolph/donation-tracker/commit/55e3ad78a9d67a60636547956fba4c60ebf224e8))
* implement database fallback for old photo attachments and resolve test environment issues ([2e996e6](https://github.com/padolph/donation-tracker/commit/2e996e668e564882d3b0993161326f67859a8237))
* implement isSafeArchiveEntryName sanitization suggested by CodeQL ([561eeee](https://github.com/padolph/donation-tracker/commit/561eeeea657c3eaf26eff03e3617a5a4c62ce896))
* implement resolveSafeArchiveTargetPath as suggested by CodeQL ([c328286](https://github.com/padolph/donation-tracker/commit/c328286455f856fd33b9232f19d32a41a56c0da6))
* inline char-by-char validation loop inside render context to resolve CodeQL XSS warning ([55665cc](https://github.com/padolph/donation-tracker/commit/55665cc83acd93e65abbfc442f563372f9648d77))
* inline path traversal sanitization checks to satisfy CodeQL inter-procedural restrictions ([768563b](https://github.com/padolph/donation-tracker/commit/768563bde442100f75aaa605c7830beb62e92258))
* make database path override dynamic and package seeded production template ([ea0b8b2](https://github.com/padolph/donation-tracker/commit/ea0b8b20a94cbd64ffd6ba7c3209e3279805a158))
* make database path override dynamic and package seeded production template ([767e78e](https://github.com/padolph/donation-tracker/commit/767e78e51b34f8d6a5d099c8ddeb631dbdcaf0df))
* make updateSettings properties optional to resolve TS compilation error ([871574c](https://github.com/padolph/donation-tracker/commit/871574c77fbfa864e85396d6a7020a5c6ee5e265))
* **mobile:** improve layout responsiveness on mobile viewports ([fedc99c](https://github.com/padolph/donation-tracker/commit/fedc99caab4b8f716af4425d28e82220e3df2110)), closes [#124](https://github.com/padolph/donation-tracker/issues/124)
* **mobile:** improve layout responsiveness on mobile viewports ([c549f4e](https://github.com/padolph/donation-tracker/commit/c549f4ea9622c66836be5c707a03be8ec51afc06))
* **orgs:** prevent deletion of organizations with existing donations ([f7f13d8](https://github.com/padolph/donation-tracker/commit/f7f13d811954b840a56ccb363714f7c2e2f85d18))
* **orgs:** prevent deletion of organizations with existing donations ([c3a6e71](https://github.com/padolph/donation-tracker/commit/c3a6e7195af5ca0927d896a583f17957507f99b2))
* prevent item duplication and make seeding idempotent ([f1d604a](https://github.com/padolph/donation-tracker/commit/f1d604af56e4c8a85fa196cea96ea82808cd9a55))
* prevent item duplication and make seeding idempotent ([1f067e3](https://github.com/padolph/donation-tracker/commit/1f067e337215439c2603dc6ecf720228734d7137))
* prevent leading zero when editing Settings numeric inputs ([26b097f](https://github.com/padolph/donation-tracker/commit/26b097f324e922f0aa6ccbb3713d1f125e129ef3))
* **prisma:** add darwin binary target for Intel macOS support ([b3824fd](https://github.com/padolph/donation-tracker/commit/b3824fd3e1e93de76c1c5170048f6288681bf382))
* **prisma:** remove unsupported RegExp /s flag for ES2017 target ([61ef673](https://github.com/padolph/donation-tracker/commit/61ef673b16844e26d529f3fd6ddd9689d9153c78))
* **reports:** format asset donations with ticker as description, shares as quantity, and total value as unitValue ([37e54f5](https://github.com/padolph/donation-tracker/commit/37e54f53fcb592b217345396363d03b54ef54075)), closes [#70](https://github.com/padolph/donation-tracker/issues/70)
* **reports:** format asset donations with ticker as description, shares as quantity, and total value as unitValue ([73e242b](https://github.com/padolph/donation-tracker/commit/73e242bf41605ba1144ee4bb08599b8bb40bf553))
* resolve CodeQL DOM-based XSS vulnerability in image preview ([c0a219e](https://github.com/padolph/donation-tracker/commit/c0a219ee43049fdecc29c19c6aa77dd7bbb6178c))
* resolve CodeQL DOM-based XSS vulnerability in image preview ([4e8db64](https://github.com/padolph/donation-tracker/commit/4e8db64dfec18ce9bd56c8452e78c73782062789))
* resolve hydration mismatch in ReportClient timestamp ([e741b29](https://github.com/padolph/donation-tracker/commit/e741b298d0f36d38d409a06152b9695f1ec2e03c))
* resolve hydration mismatch in ReportClient timestamp ([191e8b8](https://github.com/padolph/donation-tracker/commit/191e8b8004eab732375c8d5194b34403d002d8a0))
* resolve startup app icon unpacking race condition ([baeae29](https://github.com/padolph/donation-tracker/commit/baeae2996d717029fca190020ee4a6fe085e2f72))
* resolve TypeScript compiler error with Node Buffer in NextResponse constructor ([af9b998](https://github.com/padolph/donation-tracker/commit/af9b9986403071b0e6ea5804d5547cf6f55514ad))
* sanitize zip entry paths in sync actions to satisfy CodeQL ([d800995](https://github.com/padolph/donation-tracker/commit/d8009958f740e1ee82d6d36cafe6b5e941389166))
* set default marginal tax rate to 22% and AGI to $100K ([601d91a](https://github.com/padolph/donation-tracker/commit/601d91adba2f85a68746c6e5a88c6ef7b55838f2))
* set default marginal tax rate to 22% and AGI to $100K ([9f7acde](https://github.com/padolph/donation-tracker/commit/9f7acde07fb334086d29e0a2d831088ccc51c88d))
* **settings:** 134 move read-only paths outside the settings form to a dedicated system information section ([c47b5e8](https://github.com/padolph/donation-tracker/commit/c47b5e844a6fdb8b7f4691c08c2d8833701183d6))
* **settings:** move read-only paths outside the settings form to a dedicated system information section ([5015467](https://github.com/padolph/donation-tracker/commit/5015467ecf00bb93a5bff0c8cc2d65e23b832134))
* standardize PDF thumbnails and restore missing attachments in edit view ([7501f22](https://github.com/padolph/donation-tracker/commit/7501f2268b6ba7ae3a7a8f5e52cc2b0e19080563))
* strip query parameters from database path on settings page ([5d616c8](https://github.com/padolph/donation-tracker/commit/5d616c8b04c73e9e193bb1629ffd4034f7e513d3))
* sync react and react-dom versions ([b38405c](https://github.com/padolph/donation-tracker/commit/b38405c7beb8008191f01b8310b17f6b0c9b8bf8))
* sync react and react-dom versions ([cb02dbb](https://github.com/padolph/donation-tracker/commit/cb02dbb437cbe0faec41cb71fcbd2fde0ac4e89a))
* **sync:** style export and choose file buttons with accent yellow ([f05af54](https://github.com/padolph/donation-tracker/commit/f05af543809a00fb6b97d262195a31f90ebb2e1f))
* **sync:** style export and choose file buttons with accent yellow ([7977b38](https://github.com/padolph/donation-tracker/commit/7977b386f85f23b6f59b89460b401a30fcb6091e))
* **test:** dynamically check sidebar version from package.json ([156c8ee](https://github.com/padolph/donation-tracker/commit/156c8ee4e47e4fc803c7a8f9ec174e23f6ae199c))
* **test:** dynamically check sidebar version from package.json ([336a173](https://github.com/padolph/donation-tracker/commit/336a17390b13cccddacefd17c672908b2cfa5a4e))
* **test:** exclude build directories and correct mock assertions ([e658524](https://github.com/padolph/donation-tracker/commit/e6585242b010f0b821c33ece7c93b70c100b70b0))
* **ui:** correct application name to DonationTracker in layout, sidebar, and login ([4e26658](https://github.com/padolph/donation-tracker/commit/4e266585887a9e79b98017b2e291895b4b1f38f0))
* **ui:** correct application name to DonationTracker in layout, sidebar, and login ([eac53de](https://github.com/padolph/donation-tracker/commit/eac53de7a1abdb54acda7127b9fa0cb7f98624d5))
* **ui:** rename adjust tax rate button to adjust tax settings on dashboard ([d14ac8d](https://github.com/padolph/donation-tracker/commit/d14ac8d8ad9a14916b36714595cedf2b72021596)), closes [#68](https://github.com/padolph/donation-tracker/issues/68)
* **ui:** rename adjust tax rate button to adjust tax settings on dashboard ([9fb71d9](https://github.com/padolph/donation-tracker/commit/9fb71d91ea18c98adb87a2c9f93f80765d26ced4))
* update tax savings calculation and remove redundant sentence ([a315c05](https://github.com/padolph/donation-tracker/commit/a315c05484770d8e490ca24e2867660b1f7368c6))
* use --legacy-peer-deps in CI for NextAuth compatibility ([295ff14](https://github.com/padolph/donation-tracker/commit/295ff146651b932a582e3e9143946689c8cb75d3))

## [1.7.0](https://github.com/padolph/donation-tracker/compare/v1.6.1...v1.7.0) (2026-06-30)


### Features

* **auth:** implement secure scrypt password hashing and auto-migration ([d009f9b](https://github.com/padolph/donation-tracker/commit/d009f9b600f507693bdce733956abcf07ca1b305))
* secure password hashing ([803cabf](https://github.com/padolph/donation-tracker/commit/803cabf7f255c48eebaf8dc8aaf980cf8dea5885))

## [1.6.1](https://github.com/padolph/donation-tracker/compare/v1.6.0...v1.6.1) (2026-06-29)


### Bug Fixes

* **orgs:** prevent deletion of organizations with existing donations ([f7f13d8](https://github.com/padolph/donation-tracker/commit/f7f13d811954b840a56ccb363714f7c2e2f85d18))
* **orgs:** prevent deletion of organizations with existing donations ([c3a6e71](https://github.com/padolph/donation-tracker/commit/c3a6e7195af5ca0927d896a583f17957507f99b2))
* **sync:** style export and choose file buttons with accent yellow ([f05af54](https://github.com/padolph/donation-tracker/commit/f05af543809a00fb6b97d262195a31f90ebb2e1f))
* **sync:** style export and choose file buttons with accent yellow ([7977b38](https://github.com/padolph/donation-tracker/commit/7977b386f85f23b6f59b89460b401a30fcb6091e))

## [1.6.0](https://github.com/padolph/donation-tracker/compare/v1.5.5...v1.6.0) (2026-06-26)


### Features

* 133 add separate export/import page and remove data sync from settings ([23a6a70](https://github.com/padolph/donation-tracker/commit/23a6a70d2f3f599377f3734db1df8389b0e31742)), closes [#133](https://github.com/padolph/donation-tracker/issues/133)
* add separate export/import page and remove data sync from settings ([c7bd347](https://github.com/padolph/donation-tracker/commit/c7bd347be0a2d43c684dce5612555761a9f57bfe))


### Bug Fixes

* **settings:** 134 move read-only paths outside the settings form to a dedicated system information section ([c47b5e8](https://github.com/padolph/donation-tracker/commit/c47b5e844a6fdb8b7f4691c08c2d8833701183d6))
* **settings:** move read-only paths outside the settings form to a dedicated system information section ([5015467](https://github.com/padolph/donation-tracker/commit/5015467ecf00bb93a5bff0c8cc2d65e23b832134))

## [1.5.5](https://github.com/padolph/donation-tracker/compare/v1.5.4...v1.5.5) (2026-06-23)


### Bug Fixes

* 122 bug configure sqlite to utilize write ahead logging wal mode for docker environment ([f8e14f1](https://github.com/padolph/donation-tracker/commit/f8e14f15eef432401ee424b040910dc65a8f46c3)), closes [#122](https://github.com/padolph/donation-tracker/issues/122)
* 123 prevent leading zero when editing Settings numeric inputs ([e487695](https://github.com/padolph/donation-tracker/commit/e4876953b8eecec6b0b1ce8b2598ef838edac91c)), closes [#123](https://github.com/padolph/donation-tracker/issues/123)
* 125 bug editing donation date records incorrect date ([121007e](https://github.com/padolph/donation-tracker/commit/121007e48e499eb5f93e422d341bc528867b6359)), closes [#125](https://github.com/padolph/donation-tracker/issues/125)
* 131 bug fix dependency security vulnerabilities found by dependabot ([b51734d](https://github.com/padolph/donation-tracker/commit/b51734da2f8f30625396cd136ca81116c2298615))
* configure sqlite to utilize write-ahead logging (wal) mode for docker ([3126725](https://github.com/padolph/donation-tracker/commit/3126725b1bbbbcc0929af9e853f241233204648a))
* **deps:** resolve additional @babel/core and ws security audit vulnerabilities ([351c31d](https://github.com/padolph/donation-tracker/commit/351c31dd68797199382278e779594feaa1612cda))
* **deps:** resolve undici, js-yaml, and babel security vulnerabilities ([efbe294](https://github.com/padolph/donation-tracker/commit/efbe29463c658ab630165dc7682d72296a6e2974))
* enforce utc formatting for donation dates to prevent timezone shifting ([ad13c7c](https://github.com/padolph/donation-tracker/commit/ad13c7c698867a952819713b3f141f1c026fb597))
* **mobile:** improve layout responsiveness on mobile viewports ([fedc99c](https://github.com/padolph/donation-tracker/commit/fedc99caab4b8f716af4425d28e82220e3df2110)), closes [#124](https://github.com/padolph/donation-tracker/issues/124)
* **mobile:** improve layout responsiveness on mobile viewports ([c549f4e](https://github.com/padolph/donation-tracker/commit/c549f4ea9622c66836be5c707a03be8ec51afc06))
* prevent leading zero when editing Settings numeric inputs ([26b097f](https://github.com/padolph/donation-tracker/commit/26b097f324e922f0aa6ccbb3713d1f125e129ef3))
* strip query parameters from database path on settings page ([5d616c8](https://github.com/padolph/donation-tracker/commit/5d616c8b04c73e9e193bb1629ffd4034f7e513d3))

## [1.5.4](https://github.com/padolph/donation-tracker/compare/v1.5.3...v1.5.4) (2026-06-20)


### Bug Fixes

* docker prisma debug dependency ([8f9136b](https://github.com/padolph/donation-tracker/commit/8f9136b9343c85a66940d4258685822759c0ceb7))
* **docker:** configure AUTH_TRUST_HOST by default in Docker container ([2adb327](https://github.com/padolph/donation-tracker/commit/2adb3277257249519c7d279da39eec18b3204a8f))
* **docker:** configure AUTH_TRUST_HOST by default in Docker container ([b69da51](https://github.com/padolph/donation-tracker/commit/b69da5125de07fdbdabb456ea5d2f31da82f4d0c))
* **docker:** copy the entire [@prisma](https://github.com/prisma) directory to support all prisma cli dependencies ([8023194](https://github.com/padolph/donation-tracker/commit/8023194e2d8f22b2d8884c4feb7113ab17bd099e))
* **docker:** generate and load AUTH_SECRET from config.json at runtime ([8bea8d7](https://github.com/padolph/donation-tracker/commit/8bea8d744e7ecffc9ea166f20841d9af6caea20a))
* **docker:** install openssl and use production.db in container environment ([46d6f3c](https://github.com/padolph/donation-tracker/commit/46d6f3ce5fecabb67c79558dfc8ab45c90095ca4))

## [1.5.3](https://github.com/padolph/donation-tracker/compare/v1.5.2...v1.5.3) (2026-06-19)


### Bug Fixes

* **docker:** skip postinstall scripts in deps stage via ignore-scripts ([2910d00](https://github.com/padolph/donation-tracker/commit/2910d006c8fe706773396f8a01de4abf390d1e60))
* **docker:** use npm install with legacy-peer-deps to fix alpine compile failure ([e7d8d0e](https://github.com/padolph/donation-tracker/commit/e7d8d0ee829323c8d5daf812a43e998bc3a48b40))

## [1.5.2](https://github.com/padolph/donation-tracker/compare/v1.5.1...v1.5.2) (2026-06-18)


### Bug Fixes

* set default marginal tax rate to 22% and AGI to $100K ([601d91a](https://github.com/padolph/donation-tracker/commit/601d91adba2f85a68746c6e5a88c6ef7b55838f2))
* set default marginal tax rate to 22% and AGI to $100K ([9f7acde](https://github.com/padolph/donation-tracker/commit/9f7acde07fb334086d29e0a2d831088ccc51c88d))

## [1.5.1](https://github.com/padolph/donation-tracker/compare/v1.5.0...v1.5.1) (2026-06-14)


### Bug Fixes

* 85 resolve startup app icon unpacking race condition ([aabe14f](https://github.com/padolph/donation-tracker/commit/aabe14ff6ea60f9563e1fcdb766010d057105185))
* resolve startup app icon unpacking race condition ([baeae29](https://github.com/padolph/donation-tracker/commit/baeae2996d717029fca190020ee4a6fe085e2f72))

## [1.5.0](https://github.com/padolph/donation-tracker/compare/v1.4.0...v1.5.0) (2026-06-12)


### Features

* 75 feat add export import feature ([cb84677](https://github.com/padolph/donation-tracker/commit/cb84677a9f312be3b047734fbe4082d5175b371b)), closes [#75](https://github.com/padolph/donation-tracker/issues/75)
* implement sync package export and import with UI and unit tests ([5900d65](https://github.com/padolph/donation-tracker/commit/5900d655d0c7d13e1e213ad0e7805e6ce67d1214))


### Bug Fixes

* enforce string-level includes and indexOf sanitizer inline to satisfy CodeQL tracking ([269df10](https://github.com/padolph/donation-tracker/commit/269df100840f275e1d5260e4de9831cfa6069b18))
* harmonize path traversal startsWith check using path.sep separator ([576ee18](https://github.com/padolph/donation-tracker/commit/576ee18a7203f6ae64ea53feac5a66dedd8fc467))
* implement isSafeArchiveEntryName sanitization suggested by CodeQL ([561eeee](https://github.com/padolph/donation-tracker/commit/561eeeea657c3eaf26eff03e3617a5a4c62ce896))
* implement resolveSafeArchiveTargetPath as suggested by CodeQL ([c328286](https://github.com/padolph/donation-tracker/commit/c328286455f856fd33b9232f19d32a41a56c0da6))
* inline char-by-char validation loop inside render context to resolve CodeQL XSS warning ([55665cc](https://github.com/padolph/donation-tracker/commit/55665cc83acd93e65abbfc442f563372f9648d77))
* inline path traversal sanitization checks to satisfy CodeQL inter-procedural restrictions ([768563b](https://github.com/padolph/donation-tracker/commit/768563bde442100f75aaa605c7830beb62e92258))
* resolve CodeQL DOM-based XSS vulnerability in image preview ([c0a219e](https://github.com/padolph/donation-tracker/commit/c0a219ee43049fdecc29c19c6aa77dd7bbb6178c))
* resolve CodeQL DOM-based XSS vulnerability in image preview ([4e8db64](https://github.com/padolph/donation-tracker/commit/4e8db64dfec18ce9bd56c8452e78c73782062789))
* sanitize zip entry paths in sync actions to satisfy CodeQL ([d800995](https://github.com/padolph/donation-tracker/commit/d8009958f740e1ee82d6d36cafe6b5e941389166))

## [1.4.0](https://github.com/padolph/donation-tracker/compare/v1.3.0...v1.4.0) (2026-06-11)


### Features

* Force release again ([03bad30](https://github.com/padolph/donation-tracker/commit/03bad30a01feb654eb04b21eb1b56a2b3915e9a8))

## [1.3.0](https://github.com/padolph/donation-tracker/compare/v1.2.0...v1.3.0) (2026-06-11)


### Features

* Force release again ([03bad30](https://github.com/padolph/donation-tracker/commit/03bad30a01feb654eb04b21eb1b56a2b3915e9a8))

## [1.2.0](https://github.com/padolph/donation-tracker/compare/v1.1.2...v1.2.0) (2026-06-10)


### Features

* **dashboard:** generalize AGI floor description to be year-independent ([c8b8e90](https://github.com/padolph/donation-tracker/commit/c8b8e90b7fc097bd7c4eafceee383124d7f33faf))
* **dashboard:** show helper text and progress bar before AGI floor is met ([a00fd2a](https://github.com/padolph/donation-tracker/commit/a00fd2acd1cd9a723c4ea89c8ac97bebe04068b6))
* show application version at bottom of sidebar ([#84](https://github.com/padolph/donation-tracker/issues/84)) ([8a140a4](https://github.com/padolph/donation-tracker/commit/8a140a49b2fcfe5c12a11f97555453c57512ca6a))


### Bug Fixes

* add image loading retry mechanism for sidebar app icon ([#85](https://github.com/padolph/donation-tracker/issues/85)) ([60a487c](https://github.com/padolph/donation-tracker/commit/60a487c5a5f1e048a97dfbf6041f1b0d591748c1))
* **donations:** restrict condition dropdown to High and Medium and resolve relative database path mismatch ([e8dfae2](https://github.com/padolph/donation-tracker/commit/e8dfae25e68fcdbd61c8e2b58f4cf75f0eec04e8))
* **test:** dynamically check sidebar version from package.json ([336a173](https://github.com/padolph/donation-tracker/commit/336a17390b13cccddacefd17c672908b2cfa5a4e))

## [1.1.2](https://github.com/padolph/donation-tracker/compare/v1.1.1...v1.1.2) (2026-06-08)


### Bug Fixes

* implement cascading AGI limits and add remaining room UI lines ([55e3ad7](https://github.com/padolph/donation-tracker/commit/55e3ad78a9d67a60636547956fba4c60ebf224e8))
* update tax savings calculation and remove redundant sentence ([a315c05](https://github.com/padolph/donation-tracker/commit/a315c05484770d8e490ca24e2867660b1f7368c6))

## [1.1.1](https://github.com/padolph/donation-tracker/compare/v1.1.0...v1.1.1) (2026-06-07)


### Bug Fixes

* **reports:** format asset donations with ticker as description, shares as quantity, and total value as unitValue ([73e242b](https://github.com/padolph/donation-tracker/commit/73e242bf41605ba1144ee4bb08599b8bb40bf553))
* **ui:** correct application name to DonationTracker in layout, sidebar, and login ([eac53de](https://github.com/padolph/donation-tracker/commit/eac53de7a1abdb54acda7127b9fa0cb7f98624d5))
* **ui:** rename adjust tax rate button to adjust tax settings on dashboard ([9fb71d9](https://github.com/padolph/donation-tracker/commit/9fb71d91ea18c98adb87a2c9f93f80765d26ced4))

## [1.1.0](https://github.com/padolph/donation-tracker/compare/v1.0.0...v1.1.0) (2026-06-05)


### Features

* implement 2026 OBBBA tax savings compliance engine ([9d4fc22](https://github.com/padolph/donation-tracker/commit/9d4fc22b56caa656059b227a57411cde81598607))


### Bug Fixes

* make updateSettings properties optional to resolve TS compilation error ([871574c](https://github.com/padolph/donation-tracker/commit/871574c77fbfa864e85396d6a7020a5c6ee5e265))

## 1.0.0 (2026-06-04)


### Features

* add hierarchical browse feature for item selection ([67f0f5f](https://github.com/padolph/donation-tracker/commit/67f0f5fcee8f6efc11ff48d85aa556b7ed775472))
* add icons for packaged app ([3286bcd](https://github.com/padolph/donation-tracker/commit/3286bcd03086aeea41bb5293eddb0eec12f91741))
* add image overlay for donation attachments in ledger ([62f35e2](https://github.com/padolph/donation-tracker/commit/62f35e222aca61a6b4fcf4d72b409d206fd06638))
* add PDF support to donation attachment overlay ([adc6ddf](https://github.com/padolph/donation-tracker/commit/adc6ddf881b688ebd171d2c6f241e284c6830fec))
* add read-only display of image storage path to settings page ([7a1338a](https://github.com/padolph/donation-tracker/commit/7a1338ac81f4ce3f84ccda91e8d15d1ebac9cfd9))
* **auth:** add first-run setup wizard for app password ([fea4208](https://github.com/padolph/donation-tracker/commit/fea4208fcb7738c595e4b4add8ad7627691915de))
* complete User Story [#1](https://github.com/padolph/donation-tracker/issues/1) with UI overhaul and server config fixes ([dcaaf4f](https://github.com/padolph/donation-tracker/commit/dcaaf4f5549dad16ec4404fcb9cb0bc359eff242))
* configure prisma and initialize sqlite database ([749cccd](https://github.com/padolph/donation-tracker/commit/749cccdba39f99abf7df0dc906965a4c5a595392))
* **desktop:** resolve custom icon on Linux/ChromeOS and in sidebar ([f3884c9](https://github.com/padolph/donation-tracker/commit/f3884c98cf2d89f9c434e2e71d966a87fa9e48e2))
* display read-only database path on settings page and add ANTIGRAVITY.md ([9d9a3ea](https://github.com/padolph/donation-tracker/commit/9d9a3ea0735969626dceacf78342ddbdc9501c3f))
* **donations:** add dedicated donation details subview page and remove inline expansion ([ed754ff](https://github.com/padolph/donation-tracker/commit/ed754ff90c03d624420077e6f7f8e311df8b1b57))
* **donations:** relocate edit donation action from ledger table to details subview page ([320a2a3](https://github.com/padolph/donation-tracker/commit/320a2a39b3a34590a7862555361ff7eb1f7687ff))
* **electron:** handle production environment variables and dynamic database path ([0523adb](https://github.com/padolph/donation-tracker/commit/0523adbef9c5c25cfe2b44473b49dcc0d1c49d67))
* implement annual tax reporting dashboard and archival export ([601e73c](https://github.com/padolph/donation-tracker/commit/601e73ca86b20363b282835ba7b507cb10d95f74))
* implement Electron wrapper with production readiness fixes ([e916e3b](https://github.com/padolph/donation-tracker/commit/e916e3b4e1817bfc01f9fc162df2903e30fd4841))
* implement password protection via NextAuth.js ([bcee749](https://github.com/padolph/donation-tracker/commit/bcee7496458524b2961e7ce6a94deddb48f545d9))
* implement User Story [#2](https://github.com/padolph/donation-tracker/issues/2) for cash and asset donations ([20cc9d4](https://github.com/padolph/donation-tracker/commit/20cc9d46e7a088ce9f952a278b610ccc3cd54b04))
* implement User Story [#3](https://github.com/padolph/donation-tracker/issues/3) (Organization Management) and fix item search ([deaddd4](https://github.com/padolph/donation-tracker/commit/deaddd4cd184f0fbef292ea815ba7de63bd10e1d))
* implement User Story [#4](https://github.com/padolph/donation-tracker/issues/4) Donation Ledger & Browsing with edit and delete capabilities ([7724182](https://github.com/padolph/donation-tracker/commit/7724182e58407eb1a07ee5dc2fc8221f1cf67a9c))
* implement User Story [#5](https://github.com/padolph/donation-tracker/issues/5) Dashboard & Year Summaries ([4bf9cbc](https://github.com/padolph/donation-tracker/commit/4bf9cbc399cb4963413519ebf1ec47f8b7afc2de))
* **linux:** minimize window chrome by hiding default menu bar ([00ee88b](https://github.com/padolph/donation-tracker/commit/00ee88ba42f562a4bd276be93eb0a6004dbf79ac))
* populated initial db, added user stories, more AI config ([9b12643](https://github.com/padolph/donation-tracker/commit/9b126439464052bfde5f9d585182552c3cb3fa1b))
* remove nonfunctional Dashboard and Sidebar cards ([4f8e1ae](https://github.com/padolph/donation-tracker/commit/4f8e1ae304eadcaa42456b7fa4ca8436a49386e4))


### Bug Fixes

* **actions:** clean up associated photo files when a donation is deleted ([565ec4e](https://github.com/padolph/donation-tracker/commit/565ec4e5011dd2bc8a9e5b5ef52eea6037c6137e))
* **auth:** prevent generic PASSWORD environment variables from overriding setup wizard detection ([5cf2e46](https://github.com/padolph/donation-tracker/commit/5cf2e464dc601c2bb08ab5cab62dd3f234ad61eb))
* **auth:** resolve ESLint warnings in setup wizard actions and tests ([331a75d](https://github.com/padolph/donation-tracker/commit/331a75da5d7d1f06741d5b8565938d038649dd9d))
* **build:** resolve path mismatch and stale Prisma client in desktop:build ([a0ebff7](https://github.com/padolph/donation-tracker/commit/a0ebff7668654783c8bbf915ed1b207723f548b7))
* **ci:** rebuild electron native modules for linux and align prisma binary targets ([cc0194c](https://github.com/padolph/donation-tracker/commit/cc0194c319f4cfcb41ee674b0339fadbb7df81ad))
* **ci:** remove npm_config_build_from_source to prevent sharp build failure ([7ffa4a4](https://github.com/padolph/donation-tracker/commit/7ffa4a48d3ddba087a8831f3c8dcd38371e2ccf9))
* **ci:** target both x64 and arm64 architectures on macOS ([55120e8](https://github.com/padolph/donation-tracker/commit/55120e8aa802bb86e4ba7ade5e03f0a99409096e))
* **ci:** use absolute database path for production seeding in github workflow ([f4bfe14](https://github.com/padolph/donation-tracker/commit/f4bfe1440a6a22c3782d48f54a967ad7a166abc0))
* **deps:** override postcss to resolve moderate security vulnerability ([8ca37e8](https://github.com/padolph/donation-tracker/commit/8ca37e8ce453892c473cdceef59bd9d488f3d3f2))
* **desktop:** exclude tests from electron compiler in tsconfig ([72f8d98](https://github.com/padolph/donation-tracker/commit/72f8d98e239a4923f563480a2476ff9f2fe79ddf))
* **desktop:** unpack public assets in ASAR for next server to access them ([eca8a90](https://github.com/padolph/donation-tracker/commit/eca8a90b5a7f3138477d3d25e14fe43b632e1154))
* **electron:** assign DATABASE_URL to process.env before Next.js initialization ([1e06905](https://github.com/padolph/donation-tracker/commit/1e06905e8f1a51bf33614bdc58567f12eccf309c))
* implement database fallback for old photo attachments and resolve test environment issues ([2e996e6](https://github.com/padolph/donation-tracker/commit/2e996e668e564882d3b0993161326f67859a8237))
* make database path override dynamic and package seeded production template ([767e78e](https://github.com/padolph/donation-tracker/commit/767e78e51b34f8d6a5d099c8ddeb631dbdcaf0df))
* prevent item duplication and make seeding idempotent ([1f067e3](https://github.com/padolph/donation-tracker/commit/1f067e337215439c2603dc6ecf720228734d7137))
* **prisma:** add darwin binary target for Intel macOS support ([b3824fd](https://github.com/padolph/donation-tracker/commit/b3824fd3e1e93de76c1c5170048f6288681bf382))
* **prisma:** remove unsupported RegExp /s flag for ES2017 target ([61ef673](https://github.com/padolph/donation-tracker/commit/61ef673b16844e26d529f3fd6ddd9689d9153c78))
* resolve hydration mismatch in ReportClient timestamp ([191e8b8](https://github.com/padolph/donation-tracker/commit/191e8b8004eab732375c8d5194b34403d002d8a0))
* resolve TypeScript compiler error with Node Buffer in NextResponse constructor ([af9b998](https://github.com/padolph/donation-tracker/commit/af9b9986403071b0e6ea5804d5547cf6f55514ad))
* standardize PDF thumbnails and restore missing attachments in edit view ([7501f22](https://github.com/padolph/donation-tracker/commit/7501f2268b6ba7ae3a7a8f5e52cc2b0e19080563))
* sync react and react-dom versions ([cb02dbb](https://github.com/padolph/donation-tracker/commit/cb02dbb437cbe0faec41cb71fcbd2fde0ac4e89a))
* **test:** exclude build directories and correct mock assertions ([e658524](https://github.com/padolph/donation-tracker/commit/e6585242b010f0b821c33ece7c93b70c100b70b0))
* use --legacy-peer-deps in CI for NextAuth compatibility ([295ff14](https://github.com/padolph/donation-tracker/commit/295ff146651b932a582e3e9143946689c8cb75d3))
