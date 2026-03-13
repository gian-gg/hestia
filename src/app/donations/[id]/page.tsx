import { redirect } from "next/navigation";

type DonationsDetailRedirectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DonationsDetailRedirectPage({
  params,
}: DonationsDetailRedirectPageProps) {
  const { id } = await params;

  redirect(`/campaigns/${id}`);
}
