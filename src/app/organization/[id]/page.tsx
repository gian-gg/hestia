import { notFound } from "next/navigation";

import { PublicOrganizationPage } from "@/components/organizations/public-organization-page";
import { getPublicOrganizationById } from "@/lib/organizations";
import { getActiveCampaignsForOrganization } from "@/lib/public-campaigns";

type OrganizationProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrganizationProfilePage({
  params,
}: OrganizationProfilePageProps) {
  const { id } = await params;
  const organization = await getPublicOrganizationById(id);

  if (!organization) {
    notFound();
  }

  const campaigns = await getActiveCampaignsForOrganization(
    id,
    organization.name,
    organization.iconUrl,
  );

  return (
    <PublicOrganizationPage organization={organization} campaigns={campaigns} />
  );
}
