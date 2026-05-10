import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/landing/footer";
import { Skeleton } from "@/components/ui/skeleton";

type LoadingKind =
  | "campaigns-list"
  | "campaign-detail"
  | "org-detail"
  | "user-profile"
  | "my-donations"
  | "my-donation-detail"
  | "my-campaigns"
  | "my-campaign-detail"
  | "admin-dashboard"
  | "admin-detail"
  | "form-page";

interface LoadingShellProps {
  kind: LoadingKind;
}

const PUBLIC_KINDS: ReadonlySet<LoadingKind> = new Set([
  "campaigns-list",
  "campaign-detail",
  "org-detail",
  "user-profile",
]);

export function LoadingShell({ kind }: LoadingShellProps) {
  const isPublic = PUBLIC_KINDS.has(kind);

  if (isPublic) {
    return <PublicChrome>{renderSkeleton(kind)}</PublicChrome>;
  }
  return <AppContent>{renderSkeleton(kind)}</AppContent>;
}

function PublicChrome({ children }: { children: React.ReactNode }) {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading"
      className="relative flex min-h-screen flex-col bg-background text-foreground"
    >
      <AnimatedGradientBackground variant="community" />
      <Navbar />
      <section className="relative z-10 flex-1 px-4 py-10 sm:px-10 sm:py-14">
        {children}
      </section>
      <Footer />
    </main>
  );
}

function AppContent({ children }: { children: React.ReactNode }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="Loading"
      className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-6 sm:px-10 sm:py-8"
    >
      {children}
    </section>
  );
}

function renderSkeleton(kind: LoadingKind) {
  switch (kind) {
    case "campaigns-list":
      return <CampaignsListSkeleton />;
    case "campaign-detail":
      return <CampaignDetailSkeleton />;
    case "org-detail":
      return <OrgDetailSkeleton />;
    case "user-profile":
      return <UserProfileSkeleton />;
    case "my-donations":
      return <MyDonationsSkeleton />;
    case "my-donation-detail":
      return <MyDonationDetailSkeleton />;
    case "my-campaigns":
      return <MyCampaignsSkeleton />;
    case "my-campaign-detail":
      return <MyCampaignDetailSkeleton />;
    case "admin-dashboard":
      return <AdminDashboardSkeleton />;
    case "admin-detail":
      return <AdminDetailSkeleton />;
    case "form-page":
      return <FormPageSkeleton />;
  }
}

/* ─── Public ────────────────────────────────────────────────────────────── */

function CampaignsListSkeleton() {
  return (
    <div className="mx-auto max-w-[92rem] space-y-10">
      {/* Header — centered overline, big title, subhead, 3-stat grid */}
      <div className="space-y-6 text-center">
        <div className="space-y-3">
          <Skeleton className="mx-auto h-3 w-44" />
          <Skeleton className="mx-auto h-12 w-3/4 max-w-2xl sm:h-14 lg:h-16" />
          <Skeleton className="mx-auto h-4 w-2/3 max-w-lg" />
        </div>
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-1 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2 p-3">
              <Skeleton className="mx-auto h-7 w-20" />
              <Skeleton className="mx-auto h-3 w-16" />
            </div>
          ))}
        </div>
      </div>

      {/* Grid + filter pills */}
      <div className="space-y-6">
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-7 w-20" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <CampaignCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CampaignCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden border border-border/70 bg-background/72">
      <Skeleton className="h-24 w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <Skeleton className="size-9 shrink-0" />
            <Skeleton className="h-4 flex-1" />
          </div>
          <Skeleton className="h-5 w-16 shrink-0" />
        </div>
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-1.5 w-full rounded-none" />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="space-y-1 border border-border/40 bg-background/60 px-2 py-1.5"
            >
              <Skeleton className="mx-auto h-2 w-10" />
              <Skeleton className="mx-auto h-3 w-8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CampaignDetailSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-0 py-0 sm:py-2">
      {/* Back link */}
      <Skeleton className="h-3 w-28" />

      {/* Hero card */}
      <div className="overflow-hidden border border-border/60 bg-background">
        <Skeleton className="h-44 w-full rounded-none sm:h-56" />
        <div className="px-6 pb-4 sm:px-8 sm:pb-5">
          <Skeleton className="-mt-12 size-20 rounded-none border border-border/60 sm:-mt-14 sm:size-24" />
        </div>
      </div>

      {/* Title row */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-9 w-3/4 max-w-2xl sm:h-11" />
        <Skeleton className="h-4 w-2/3 max-w-xl" />
      </div>

      {/* Stats / progress card */}
      <div className="border border-border/70 bg-background/72 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <Skeleton className="h-7 w-28 sm:h-8" />
          <Skeleton className="h-3 w-32" />
        </div>
        <Skeleton className="h-2 w-full rounded-none" />
        <div className="mt-4 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <Skeleton className="h-3 w-14" />
              <Skeleton className="h-5 w-16" />
            </div>
          ))}
        </div>
      </div>

      {/* Tab strip + content */}
      <div className="space-y-4">
        <div className="flex gap-2 border-b border-border/60">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-24" />
          ))}
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}

function OrgDetailSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Skeleton className="h-3 w-28" />
      <div className="border border-border/60 bg-background p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <Skeleton className="size-16 shrink-0 sm:size-20" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-7 w-2/3 sm:h-9" />
            <Skeleton className="h-4 w-full max-w-lg" />
          </div>
        </div>
      </div>
      <Skeleton className="h-5 w-40" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CampaignCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

function UserProfileSkeleton() {
  return (
    <div className="mx-auto max-w-[92rem] space-y-8">
      <div className="border border-border/60 bg-background p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <Skeleton className="size-16 shrink-0 sm:size-20" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-7 w-1/2 sm:h-9" />
            <Skeleton className="h-4 w-3/4 max-w-2xl" />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-6 w-20" />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── App (inside AppShell) ─────────────────────────────────────────────── */

function WorkspaceHeader({
  subheadWidth = "w-2/3",
}: {
  subheadWidth?: string;
}) {
  return (
    <div className="space-y-2">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-8 w-1/2 max-w-md sm:h-9" />
      <Skeleton className={`h-4 max-w-2xl ${subheadWidth}`} />
    </div>
  );
}

function MyDonationsSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-8 w-56" />
          </div>
          <Skeleton className="h-3 w-40" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="space-y-2 border border-border/60 bg-background p-4"
            >
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-7 w-32" />
              <Skeleton className="h-3 w-40" />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <Skeleton className="h-5 w-44" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    </div>
  );
}

function MyDonationDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-3 w-28" />
      <div className="border border-border/60 bg-background p-6">
        <div className="space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-6 w-20" />
            </div>
          ))}
        </div>
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

function MyCampaignsSkeleton() {
  return (
    <div className="space-y-6">
      <WorkspaceHeader />
      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-12 sm:size-14" />
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
          <Skeleton className="h-9 w-32" />
        </div>
        <ul className="mt-4 grid gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i}>
              <CampaignRowSkeleton />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CampaignRowSkeleton() {
  return (
    <div className="flex items-center gap-4 border border-border/60 bg-background p-4 sm:p-5">
      <Skeleton className="size-12 shrink-0 sm:size-14" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <Skeleton className="h-4 w-2/5 max-w-xs" />
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="size-3 shrink-0" />
    </div>
  );
}

function MyCampaignDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-3 w-28" />
      <div className="space-y-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-8 w-2/3 max-w-xl sm:h-10" />
        <Skeleton className="h-4 w-1/2 max-w-md" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="space-y-2 border border-border/60 bg-background p-4"
          >
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-6 w-24" />
          </div>
        ))}
      </div>
      <div className="border border-border/60 bg-background p-5">
        <Skeleton className="h-5 w-44" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminDashboardSkeleton() {
  return (
    <div className="space-y-6">
      <WorkspaceHeader />
      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-7 w-24" />
        ))}
      </div>
      <ul className="grid gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i}>
            <CampaignRowSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}

function AdminDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-3 w-28" />
      <div className="border border-border/60 bg-background p-6">
        <div className="flex items-start gap-4">
          <Skeleton className="size-14 shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-9 w-24" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="space-y-2 border border-border/60 bg-background p-4"
          >
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

function FormPageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <WorkspaceHeader subheadWidth="w-3/4" />
      <div className="space-y-5 border border-border/60 bg-background p-5 sm:p-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  );
}
