import { notFound } from "next/navigation";

import { PublicUserPage } from "@/components/users/public-user-page";
import { getOrganizationForUser } from "@/lib/organizations";
import { getPublicUserById, listPublicDonationsForUser } from "@/lib/users";

export const dynamic = "force-dynamic";

type UserProfileRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function UserProfileRoute({
  params,
}: UserProfileRouteProps) {
  const { id } = await params;

  const user = await getPublicUserById(id);
  if (!user) {
    notFound();
  }

  const [organization, donations] = await Promise.all([
    getOrganizationForUser(id),
    listPublicDonationsForUser(id),
  ]);

  return (
    <PublicUserPage
      user={user}
      organization={organization}
      donations={donations}
    />
  );
}
