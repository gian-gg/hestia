import { notFound } from "next/navigation";

import { PublicProfilePage } from "@/components/users/public-profile-page";
import { getPublicProfilePageData } from "@/lib/user-profiles";

type UserProfilePageRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function UserProfilePageRoute({
  params,
}: UserProfilePageRouteProps) {
  const { id } = await params;
  const pageData = getPublicProfilePageData(id);

  if (!pageData) {
    notFound();
  }

  return <PublicProfilePage pageData={pageData} />;
}
