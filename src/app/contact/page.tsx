import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { CalendlyEventTracker } from "@/components/calendly-event-tracker";
import { CalendlyInlineWidget } from "@/components/calendly-inline-widget";
import { Button } from "@/components/ui/button";

const CALENDLY_URL =
  "https://calendly.com/anmolkumar2003-work/30-minute-discovery-call";

export const metadata: Metadata = {
  title: "Contact Me",
  description: "Get in touch or book a 30-minute discovery call.",
};

export default function ContactPage() {
  return (
    <AppShell backHref="/" backLabel="Home">
      <CalendlyEventTracker />
      <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-emerald-700 dark:text-emerald-400">Let&apos;s talk</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-ink dark:text-slate-100 sm:text-5xl">
            Contact Me
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            Have a project in mind or want to discuss an idea? Book a time that
            works for you.
          </p>
        </div>

        <section
          className="mt-10 overflow-hidden rounded-3xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 shadow-[0_22px_60px_-42px_rgba(15,23,42,0.4)] sm:mt-12"
          aria-labelledby="schedule-heading"
        >
          <div className="flex flex-col gap-5 border-b border-slate-100 dark:border-night-800 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 id="schedule-heading" className="text-xl font-semibold tracking-tight text-ink dark:text-slate-100">
                Schedule a discovery call
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Choose a convenient time for a 30-minute conversation.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="self-start sm:self-auto">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Open Calendly in a new tab
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          {/* Calendly's booking page is always light (custom colours need a
              paid Calendly plan), so this panel stays light in dark mode too. */}
          <div className="overflow-hidden bg-white [color-scheme:light]">
            <CalendlyInlineWidget url={CALENDLY_URL} />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
