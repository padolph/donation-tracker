import { getOrganizations } from '../actions/organizationActions';
import OrganizationsClient from './OrganizationsClient';

export default async function OrganizationsPage() {
  const result = await getOrganizations();
  const organizations = result.success && result.organizations ? result.organizations : [];

  return <OrganizationsClient initialOrganizations={organizations} />;
}
