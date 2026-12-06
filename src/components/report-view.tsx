import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleGauge,
  ExternalLink,
  Flag,
  Link2,
  Search,
  Target,
  UsersRound,
} from "lucide-react";

import type { OpportunityReport } from "@/lib/reports/types";
import { UNSCORED_REASON } from "@/lib/scoring/score-support";

const priorityStyles = {
  high: "bg-red-50 dark:bg-red-400/10 text-red-700 dark:text-red-300 border-red-100 dark:border-red-400/20",
  medium: "bg-amber-50 dark:bg-amber-400/10 text-amber-700 dark:text-amber-300 border-amber-100 dark:border-amber-400/20",
  low: "bg-slate-100 dark:bg-night-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-night-700",
};

function compactNumber(value: number) {
  return new Intl.NumberFormat("en-IN", {
    notation: value >= 1_000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

function trendSummary(
  trend: Array<{ month: string; volume: number }> | null,
) {
  if (!trend?.length) return null;
  return trend
    .slice(-3)
    .map(({ month, volume }) => `${month.slice(5)}: ${compactNumber(volume)}`)
    .join(" · ");
}

export function ReportView({
  businessName,
  websiteUrl,
  primaryService,
  location,
  score,
  report,
}: {
  businessName: string;
  websiteUrl: string;
  primaryService: string;
  location: string;
  score: number;
  report: OpportunityReport;
}) {
  // dataAvailability.serp is true exactly when isScoreSupported() holds.
  const scored = report.dataAvailability.serp;
  const availabilityItems = [
    ["Website research", report.dataAvailability.website],
    ["Search results", report.dataAvailability.serp],
    ["Keyword metrics", report.dataAvailability.keywordMetrics],
    ["AI synthesis", report.dataAvailability.aiSynthesis],
  ] as const;

  const reportSections = [
    ["Website", "website-findings"],
    ["Search landscape", "serp-findings"],
    ["Competitors", "competitor-findings"],
    ["Keywords", "keyword-opportunities"],
    ["Recommendations", "recommendations"],
    ["Roadmap", "roadmap"],
  ] as const;

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <section className="rounded-3xl bg-ink p-6 text-white dark:ring-1 dark:ring-white/10 shadow-[0_28px_70px_-45px_rgba(15,23,42,0.65)] sm:p-9 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
            SEO opportunity report
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
            {businessName}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
            <span>{primaryService}</span>
            <span aria-hidden="true">·</span>
            <span>{location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              {new URL(websiteUrl).hostname}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="mt-8 flex items-center gap-4 lg:mt-0">
          {scored ? (
            <div className="grid size-24 place-items-center rounded-full border-[8px] border-emerald-300/25 bg-white/5">
              <span className="text-4xl font-bold tracking-tight">{score}</span>
            </div>
          ) : (
            <div
              className="grid size-24 place-items-center rounded-full border-[8px] border-white/10 bg-white/5"
              aria-label="Not scored"
              role="img"
            >
              <span className="text-4xl font-bold tracking-tight text-slate-400" aria-hidden="true">
                —
              </span>
            </div>
          )}
          <div className="max-w-40">
            <p className="text-sm font-semibold">SEO Opportunity Score</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              {scored ? "Deterministic, evidence-weighted" : `Not scored. ${UNSCORED_REASON}`}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-3xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 p-6 sm:p-8">
          <p className="eyebrow text-emerald-700 dark:text-emerald-400">Executive summary</p>
          <p className="mt-4 text-xl font-medium leading-8 tracking-[-0.015em] text-ink dark:text-slate-100">
            {report.executiveSummary.overallAssessment}
          </p>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            {report.executiveSummary.businessImplication}
          </p>
        </div>
        <div className="rounded-3xl border border-emerald-200 dark:border-emerald-400/25 bg-emerald-50 dark:bg-emerald-400/10 p-6 sm:p-8">
          <CircleGauge className="size-6 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <h2 className="mt-4 font-semibold text-ink dark:text-slate-100">Evidence coverage</h2>
          <div className="mt-5 space-y-3 text-sm">
            {availabilityItems.map(([label, available]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <span className="text-slate-600 dark:text-slate-300">{label}</span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    available ? "text-emerald-800 dark:text-emerald-300" : "text-amber-800 dark:text-amber-300"
                  }`}
                >
                  {available ? (
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="size-4" aria-hidden="true" />
                  )}
                  {available ? "Available" : "Unavailable"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav
        aria-label="Report sections"
        className="mt-6 rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 px-5 py-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
            Jump to
          </span>
          {reportSections.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-slate-200 dark:border-night-700 bg-slate-50 dark:bg-night-850 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-emerald-300 dark:hover:border-emerald-400/40 hover:bg-emerald-50 dark:hover:bg-emerald-400/10 hover:text-emerald-800 dark:hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section id="website-findings" className="mt-10 scroll-mt-24">
        <SectionHeading
          icon={Search}
          eyebrow="Website research"
          title="Website findings"
          description="Direct observations are separated from their likely business impact."
        />
        {report.websiteFindings.length ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {report.websiteFindings.map((finding) => (
              <article
                id={finding.id}
                key={finding.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 p-6 target:border-emerald-400 target:ring-4 target:ring-emerald-100 dark:target:ring-emerald-400/20"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{finding.id}</span>
                  <span className={`rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${priorityStyles[finding.severity]}`}>
                    {finding.severity}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink dark:text-slate-100">{finding.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{finding.evidence}</p>
                <div className="mt-4 border-l-2 border-emerald-300 dark:border-emerald-400/40 pl-3 text-sm leading-6 text-slate-700 dark:text-slate-200">
                  <strong className="text-ink dark:text-slate-100">Why it matters:</strong> {finding.impact}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyEvidence message="No website findings were produced for this assessment." />
        )}
      </section>

      <section id="serp-findings" className="mt-12 scroll-mt-24">
        <SectionHeading
          icon={Search}
          eyebrow="SERP analysis"
          title="Search landscape findings"
          description="Intent, ranking position, and visible result features show where the business can compete."
        />
        {report.serpFindings.length ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {report.serpFindings.map((finding) => (
              <article
                id={finding.id}
                key={finding.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 p-6 target:border-emerald-400 target:ring-4 target:ring-emerald-100 dark:target:ring-emerald-400/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{finding.id}</span>
                  <span className="rounded-full border border-slate-200 dark:border-night-700 bg-slate-50 dark:bg-night-850 px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                    {finding.rankingPosition ? `Rank #${finding.rankingPosition}` : "Not found"}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink dark:text-slate-100">{finding.keyword}</h3>
                <p className="mt-1 text-sm font-medium text-emerald-800 dark:text-emerald-300">{finding.intent}</p>
                {finding.serpCharacteristics.length ? (
                  <ul
                    aria-label={`SERP characteristics for ${finding.keyword}`}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {finding.serpCharacteristics.map((characteristic) => (
                      <li
                        key={characteristic}
                        className="rounded-full bg-emerald-50 dark:bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
                      >
                        {characteristic}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-5 rounded-xl bg-slate-50 dark:bg-night-850 p-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  <strong className="text-ink dark:text-slate-100">Observed evidence:</strong> {finding.evidence}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyEvidence message="No search-result findings were available for this assessment." />
        )}
      </section>

      <section id="competitor-findings" className="mt-12 scroll-mt-24">
        <SectionHeading
          icon={UsersRound}
          eyebrow="Competitor analysis"
          title="Competitor evidence"
          description="Recurring search competitors reveal positioning strengths and specific content gaps."
        />
        {report.competitorFindings.length ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {report.competitorFindings.map((finding) => (
              <article
                id={finding.id}
                key={finding.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 p-6 target:border-emerald-400 target:ring-4 target:ring-emerald-100 dark:target:ring-emerald-400/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{finding.id}</span>
                  <span className="rounded-full border border-slate-200 dark:border-night-700 bg-slate-50 dark:bg-night-850 px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                    {finding.type}
                  </span>
                </div>
                <h3 className="mt-4 break-words text-lg font-semibold tracking-tight text-ink dark:text-slate-100">{finding.domain}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{finding.positioning}</p>
                {finding.strengths.length ? (
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Observed strengths</p>
                    <ul className="mt-3 space-y-2">
                      {finding.strengths.map((strength) => (
                        <li key={strength} className="flex gap-2 text-sm leading-6 text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-5 border-l-2 border-amber-300 dark:border-amber-400/40 pl-3 text-sm leading-6 text-slate-700 dark:text-slate-200">
                  <strong className="text-ink dark:text-slate-100">Opportunity gap:</strong> {finding.gap}
                </div>
                <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-200">Evidence:</strong> {finding.evidence}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <EmptyEvidence message="No recurring competitors were identified in the collected results." />
        )}
      </section>

      <section id="keyword-opportunities" className="mt-12 scroll-mt-24">
        <SectionHeading
          icon={BarChart3}
          eyebrow="Search visibility"
          title="Keyword opportunities"
          description="Existing opportunities build on current visibility; potential opportunities fill a proven gap."
        />
        {report.keywordOpportunities.length ? (
          <>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[980px] text-left text-sm">
                  <thead className="border-b border-slate-200 dark:border-night-700 bg-slate-50 dark:bg-night-850 text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="px-5 py-4 font-bold">Keyword</th>
                      <th className="px-5 py-4 font-bold">Volume</th>
                      <th className="px-5 py-4 font-bold">Avg. CPC</th>
                      <th className="px-5 py-4 font-bold">Paid competition</th>
                      <th className="px-5 py-4 font-bold">Rank</th>
                      <th className="px-5 py-4 font-bold">Type</th>
                      <th className="px-5 py-4 font-bold">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-night-800">
                    {report.keywordOpportunities.map((keyword) => (
                      <tr key={keyword.keyword} className="align-top">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-ink dark:text-slate-100">{keyword.keyword}</p>
                          <p className="mt-1 max-w-md text-xs leading-5 text-slate-500 dark:text-slate-400">{keyword.rationale}</p>
                        </td>
                        <td className="px-5 py-4 font-mono text-slate-700 dark:text-slate-200">
                          <p>{keyword.searchVolume?.toLocaleString("en-IN") ?? "Unavailable"}</p>
                          {trendSummary(keyword.monthlyTrend) ? (
                            <p className="mt-1 whitespace-nowrap text-[11px] text-slate-400 dark:text-slate-500">
                              {trendSummary(keyword.monthlyTrend)}
                            </p>
                          ) : null}
                        </td>
                        <td className="px-5 py-4 font-mono text-slate-700 dark:text-slate-200">
                          {keyword.cpc === null ? "Unavailable" : keyword.cpc.toFixed(2)}
                        </td>
                        <td className="px-5 py-4 font-mono text-slate-700 dark:text-slate-200">
                          {keyword.paidCompetitionSignal === null
                            ? "Unavailable"
                            : `${Math.round(keyword.paidCompetitionSignal * 100)}/100`}
                        </td>
                        <td className="px-5 py-4 font-mono text-slate-700 dark:text-slate-200">
                          {keyword.rankingPosition ? `#${keyword.rankingPosition}` : "Not found"}
                        </td>
                        <td className="px-5 py-4 capitalize text-slate-700 dark:text-slate-200">{keyword.opportunityType}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${priorityStyles[keyword.priority]}`}>
                            {keyword.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Average CPC is shown in the connected Google Ads account currency. Paid competition is advertising data and is not presented as SEO difficulty.
            </p>
          </>
        ) : (
          <EmptyEvidence message="No keyword opportunities could be scored for this assessment." />
        )}
      </section>

      <section id="recommendations" className="mt-12 scroll-mt-24">
        <SectionHeading
          icon={Target}
          eyebrow="Priority actions"
          title="Recommendations tied to evidence"
          description="Each action points back to the findings that justify it."
        />
        {report.recommendations.length ? (
          <div className="mt-5 space-y-4">
            {report.recommendations.map((recommendation, index) => (
              <article key={recommendation.id} className="grid gap-5 rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-start">
                <span className="grid size-10 place-items-center rounded-xl bg-ink font-mono text-sm font-bold text-white dark:bg-night-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{recommendation.id}</span>
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${priorityStyles[recommendation.priority]}`}>
                      {recommendation.priority}
                    </span>
                  </div>
                  <h3 className="mt-3 font-semibold leading-6 text-ink dark:text-slate-100">{recommendation.action}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{recommendation.impact}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>Evidence:</span>
                    {recommendation.evidenceRefs.map((evidenceId) => (
                      <a
                        key={evidenceId}
                        href={`#${evidenceId}`}
                        aria-label={`View evidence ${evidenceId}`}
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-200 dark:border-emerald-400/25 bg-emerald-50 dark:bg-emerald-400/10 px-2.5 py-1 font-mono font-bold text-emerald-800 dark:text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-400/15 focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        {evidenceId}
                        <Link2 className="size-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-night-850 px-3 py-2 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Effort</p>
                  <p className="mt-0.5 text-sm font-semibold capitalize text-ink dark:text-slate-100">{recommendation.effort}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyEvidence message="No evidence-backed recommendations could be made from the collected data." />
        )}
      </section>

      <section id="roadmap" className="mt-12 scroll-mt-24">
        <SectionHeading
          icon={Flag}
          eyebrow="Execution roadmap"
          title="Your 30 / 60 / 90-day plan"
          description="Sequence the work so early improvements support later expansion."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            ["30 days", report.nextSteps.days30],
            ["60 days", report.nextSteps.days60],
            ["90 days", report.nextSteps.days90],
          ].map(([label, steps], columnIndex) => (
            <article key={label as string} className="rounded-2xl border border-slate-200 dark:border-night-700 bg-white dark:bg-night-900 p-6">
              <p className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">0{columnIndex + 1}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink dark:text-slate-100">{label as string}</h3>
              <ul className="mt-5 space-y-4">
                {(steps as string[]).map((step) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    <ArrowRight className="mt-1 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    {step}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-10 rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/10 px-5 py-4 text-sm leading-6 text-amber-900 dark:text-amber-200">
        <strong>Data note:</strong> {report.dataAvailability.notes.join(" ")}
      </div>
    </div>
  );
}

function EmptyEvidence({ message }: { message: string }) {
  return (
    <div className="mt-5 rounded-2xl border border-dashed border-slate-300 dark:border-night-600 bg-slate-50 dark:bg-night-850 px-5 py-6 text-sm leading-6 text-slate-600 dark:text-slate-300">
      <span className="inline-flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
        <AlertCircle className="size-4" aria-hidden="true" />
        Data unavailable
      </span>
      <p className="mt-2">{message}</p>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  icon: typeof Search;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-100 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <p className="eyebrow text-emerald-700 dark:text-emerald-400">{eyebrow}</p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-ink dark:text-slate-100 sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}
