import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/site/CtaBand";
import { Gallery } from "@/components/site/Gallery";
import { OrgCharts } from "@/components/site/OrgCharts";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { company, experienceNote, leader, orgCharts, stats, workSamples } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "RED (Resilient Envelope Design): mission, leadership, organisation and selected work samples of a specialist façade engineering consultancy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About RED" title="Resilient Envelope Design.">
        {company.intro}
      </PageHeader>

      <section className="shell py-16 sm:py-24">
        <div className="grid gap-px bg-line md:grid-cols-2">
          <div className="bg-white py-8 md:pr-12">
            <p className="eyebrow">Our mission</p>
            <p className="mt-4 text-2xl leading-snug font-semibold tracking-tight sm:text-[1.7rem]">{company.mission}</p>
          </div>
          <div className="bg-white py-8 md:pl-12">
            <p className="eyebrow">Our vision</p>
            <p className="mt-4 text-2xl leading-snug font-semibold tracking-tight sm:text-[1.7rem]">{company.vision}</p>
          </div>
        </div>
        <dl className="mt-14 grid gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col border-t-2 border-ink pt-5">
              <dt className="mt-1 text-sm font-semibold">{stat.label}</dt>
              <dd className="order-first text-5xl font-bold tracking-[-0.04em] text-red">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-subtle">{experienceNote}</p>
      </section>

      <section id="leadership" className="scroll-mt-24 bg-paper-2">
        <div className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="eyebrow">Leadership</p>
            <Image
              src={leader.photo}
              alt={`Portrait of ${leader.name}`}
              width={906}
              height={906}
              sizes="(min-width: 1024px) 24rem, 20rem"
              className="mt-6 w-full max-w-xs border-b-[6px] border-red lg:max-w-none"
            />
          </div>
          <div className="lg:col-span-8">
            <h2 className="section-title">{leader.name}</h2>
            <p className="mt-2 font-semibold text-ink-2">{leader.title}</p>
            <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-muted">
              {leader.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-10 text-sm font-bold tracking-wide uppercase">Credentials</h3>
            <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {leader.credentials.map((c) => (
                <div key={c.short} className="flex gap-4 border-b border-line pb-3">
                  <dt className="w-28 shrink-0 font-bold text-red">{c.short}</dt>
                  <dd className="text-sm leading-relaxed text-ink-2">{c.long}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold tracking-wide uppercase">Education</h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-2">
                  {leader.education.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-wide uppercase">Regional experience</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{leader.regions}</p>
              </div>
            </div>
            <h3 className="mt-10 text-sm font-bold tracking-wide uppercase">Recent roles</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {leader.recentRoles.map((r) => (
                <li key={r.project} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[14rem_1fr]">
                  <div>
                    <p className="font-bold">{r.project}</p>
                    <p className="text-sm text-muted">
                      {r.place}, {r.period}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-2">{r.role}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-sm font-bold tracking-wide uppercase">Projects involved</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {leader.involvement.map((p) => (
                <li key={p} className="border border-line bg-white px-3 py-1.5 text-sm text-ink-2">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="Organisation" title="Teams shaped around each project.">
          Dedicated resources for design, engineering, consultancy and site supervision. Roles are combined or
          expanded to suit the size, complexity and programme of each project.
        </SectionHeading>
        <div className="mt-12">
          <OrgCharts charts={orgCharts} />
        </div>
      </section>

      <section className="border-t border-line bg-paper-2">
        <div className="shell py-16 sm:py-24">
          <SectionHeading eyebrow="Selected work samples" title="Drawn by hand, proven in detail.">
            Sketches, system details, shop drawings and BIM work from the professional portfolio of RED leadership.
          </SectionHeading>
          <div className="mt-14 space-y-16">
            {workSamples.map((group) => (
              <div key={group.title}>
                <div className="mb-6 flex flex-col gap-1 border-b border-line pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-bold tracking-tight">{group.title}</h3>
                  <p className="text-sm text-muted">{group.text}</p>
                </div>
                <Gallery
                  fit="contain"
                  columns={group.items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}
                  images={group.items.map((item) => ({
                    src: `/images/work/${item.file}.jpg`,
                    alt: item.title,
                    caption: item.title,
                    width: item.width,
                    height: item.height,
                  }))}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
