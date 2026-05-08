import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Building01Icon,
  CharityIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MotionItem, MotionStagger } from "@/components/motion/primitives";

const ORG_BENEFITS: readonly string[] = [
  "Publish verified fundraising campaigns",
  "Receive donations under your organization",
  "Get a public organization profile",
] as const;

const DONOR_BENEFITS: readonly string[] = [
  "Browse and support active campaigns",
  "Track every donation in one place",
  "Upgrade to an organization any time",
] as const;

export function AccountPathOptions() {
  return (
    <MotionStagger className="grid flex-1 gap-4 lg:grid-cols-2">
      <MotionItem>
        <Card className="flex h-full flex-col gap-6 py-6">
          <CardHeader className="gap-3">
            <div
              aria-hidden
              className="flex h-10 w-10 items-center justify-center border border-border/60 bg-background/60 text-foreground"
            >
              <HugeiconsIcon
                icon={Building01Icon}
                size={20}
                strokeWidth={1.6}
              />
            </div>
            <CardTitle className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
              Create an organization
            </CardTitle>
            <CardDescription>
              Run verified fundraising campaigns. You&apos;ll need to submit
              documents for verification before campaigns can go live.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-6">
            <ul className="space-y-2 text-xs text-muted-foreground">
              {ORG_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={14}
                    strokeWidth={2.2}
                    className="mt-[2px] shrink-0 text-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2">
              <Button
                type="button"
                disabled
                className="w-full justify-center gap-2"
              >
                Create organization
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  strokeWidth={2.2}
                />
              </Button>
              <p className="text-center text-[10px] font-medium tracking-[0.18em] uppercase text-muted-foreground/70">
                Coming soon
              </p>
            </div>
          </CardContent>
        </Card>
      </MotionItem>

      <MotionItem>
        <Card className="flex h-full flex-col gap-6 py-6">
          <CardHeader className="gap-3">
            <div
              aria-hidden
              className="flex h-10 w-10 items-center justify-center border border-border/60 bg-background/60 text-foreground"
            >
              <HugeiconsIcon icon={CharityIcon} size={20} strokeWidth={1.6} />
            </div>
            <CardTitle className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
              Continue as a donor
            </CardTitle>
            <CardDescription>
              Keep your account personal. Browse and support campaigns from
              verified organizations — no extra setup required.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-6">
            <ul className="space-y-2 text-xs text-muted-foreground">
              {DONOR_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={14}
                    strokeWidth={2.2}
                    className="mt-[2px] shrink-0 text-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              variant="outline"
              className="w-full justify-center gap-2"
            >
              <Link href="/app/my-donations">
                Continue to donations
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  strokeWidth={2.2}
                />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </MotionItem>
    </MotionStagger>
  );
}
