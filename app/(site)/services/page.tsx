import type { Metadata } from "next";
import { Check } from "@/components/icons";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { expertise, methodology, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Façade design and engineering, performance engineering, technical documentation, BIM, construction quality assurance and design management.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Specialist façade services.">
        Technical support across the building envelope lifecycle, from the first system concept to testing, site
        supervision and handover.
      </PageHeader>

      <section className="shell py-16 sm:py-24">
        <ol className="divide-y divide-line border-y border-line">
          {services.map((service, i) => (
            <li key={service.title} className="grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14">
              <div className="md:col-span-1">
                <span className="text-sm font-bold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="md:col-span-5">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{service.title}</h2>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">{service.summary}</p>
              </div>
              <ul className="grid gap-3 md:col-span-6 md:pt-1">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.98rem] text-ink-2">
                    <Check size={18} className="mt-0.5 shrink-0 text-red" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-paper-2">
        <div className="shell py-16 sm:py-24">
          <SectionHeading eyebrow="Methodology" title="From concept to delivery.">
            Stage-based engineering with clear technical deliverables and review gates. Each stage closes with a
            documented review before the next one starts.
          </SectionHeading>
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:gap-6">
            <span aria-hidden className="absolute top-[1.1rem] right-0 left-0 hidden h-px bg-line lg:block" />
            {methodology.map((stage, i) => (
              <li key={stage.title} className="relative flex gap-5 lg:block">
                <span className="relative inline-flex size-9 shrink-0 items-center justify-center bg-red text-sm font-bold text-white tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:mt-6">
                  <h3 className="text-lg font-bold">{stage.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{stage.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading eyebrow="Key expertise" title="What our leadership brings to a project." className="lg:col-span-5" />
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
            {expertise.map((item) => (
              <li key={item} className="flex items-center gap-3 border-b border-line py-4 text-[1rem] font-medium">
                <span aria-hidden className="h-0.5 w-4 shrink-0 bg-red" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
