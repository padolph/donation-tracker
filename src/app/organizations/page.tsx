import { getOrganizations } from '../actions/organizationActions';
import { unwrapResult } from '@/lib/actionResult';
import OrganizationsClient from './OrganizationsClient';

export default async function OrganizationsPage() {
  const result = await getOrganizations();
  const organizations = unwrapResult(result, 'organizations', []);

  return <OrganizationsClient initialOrganizations={organizations} />;
}
