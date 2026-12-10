import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/icons";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader } from "@/components/site/PageHeader";
import { researchThemes } from "@/lib/content";
import { getPublications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Technical publications on façade engineering: glass breakage, climatic loads on IGUs, vapour control, heat transfer, embodied carbon, bent glass and façade standards.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const publications = await getPublications();
  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);
  const range = years.length ? `${years[years.length - 1]}–${years[0]}` : "";

  return (
    <>
      <PageHeader eyebrow="Knowledge" title="Engineering informed by research.">
        {publications.length} technical publications{range && ` (${range})`} by RED leadership, shared openly with
        the façade community.
      </PageHeader>

      <section className="shell grid gap-14 py-16 sm:py-24 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="eyebrow">Research themes</h2>
            <ul className="mt-5 space-y-3">
              {researchThemes.map((theme) => (
                <li key={theme} className="flex items-start gap-3 text-lg leading-snug font-medium">
                  <span aria-hidden className="mt-3 h-0.5 w-4 shrink-0 bg-red" />
                  {theme}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {publications.length === 0 ? (
            <p className="text-muted">Publications will appear here soon.</p>
          ) : (
            <div className="space-y-14">
              {years.map((year) => (
                <section key={year} aria-labelledby={`year-${year}`}>
                  <h2 id={`year-${year}`} className="text-5xl font-bold tracking-[-0.04em] text-red">
                    {year}
                  </h2>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {publications
                      .filter((p) => p.year === year)
                      .map((pub) => (
                        <li key={pub.id}>
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start justify-between gap-6 py-5"
                          >
                            <span>
                              <span className="block text-lg leading-snug font-semibold tracking-tight transition-colors group-hover:text-red sm:text-xl">
                                {pub.title}
                              </span>
                              <span className="mt-1 block text-sm text-subtle">{pub.outlet}</span>
                            </span>
                            <ArrowUpRight className="mt-1 shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red" />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
