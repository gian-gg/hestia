import { notFound } from "next/navigation";

import { PublicUserPage } from "@/components/users/public-user-page";
import { getOrganizationForUser } from "@/lib/organizations";
import { getPublicUserById } from "@/lib/users";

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

  const organization = await getOrganizationForUser(id);

  return <PublicUserPage user={user} organization={organization} />;
}
