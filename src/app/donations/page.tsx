import React from 'react';
import DonationsClient, { DonationEvent } from './DonationsClient';
import { getDonations } from '@/app/actions/donationActions';
import { getOrganizations } from '@/app/actions/organizationActions';
import { unwrapResult } from '@/lib/actionResult';

export default async function DonationsPage() {
  const [donationsResult, organizationsResult] = await Promise.all([
    getDonations({}),
    getOrganizations(),
  ]);

  const donations = unwrapResult(donationsResult, 'donations', []);
  const organizations = unwrapResult(organizationsResult, 'organizations', []);

  return (
    <DonationsClient
      initialDonations={donations as unknown as DonationEvent[]}
      organizations={organizations}
    />
  );
}
