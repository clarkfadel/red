import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/site/PageHeader";
import { ProjectCard } from "@/components/site/ProjectCard";
import { company, experienceNote, leader, methodology, services, stats } from "@/lib/content";
import { getFeaturedProjects, getPublications } from "@/lib/data";

export default async function HomePage() {
  const [featured, publications] = await Promise.all([getFeaturedProjects(), getPublications()]);

  return (
    <>
      {/* Hero: mirrors the portfolio cover, type on the left and the podium photo on the right. */}
      <section className="border-b border-line">
        <div className="grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:py-24 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))]">
            <p className="eyebrow animate-fade-up">Façade engineering consultancy</p>
            <h1 className="display-title mt-6 animate-fade-up [animation-delay:60ms]">
              Engineering
              <br />
              the envelope.
            </h1>
            <p className="lead mt-6 max-w-xl animate-fade-up [animation-delay:120ms]">
              {company.expansion}: integrating design intent, technical performance and constructability, from first
              sketch to handover.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 animate-fade-up [animation-delay:180ms]">
              <Link href="/contact" className="btn-primary">
                Start a project <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="btn-outline">
                View projects
              </Link>
            </div>
            <p className="mt-12 border-t border-line pt-5 text-sm font-semibold tracking-wide text-ink-2 animate-fade-up [animation-delay:240ms]">
              {company.tagline}
            </p>
          </div>
          <div className="relative min-h-[22rem] border-l-[6px] border-red sm:min-h-[30rem] lg:min-h-0">
            <Image
              src="/images/hero/burj-khalifa-podium.jpg"
              alt="Curved glass curtain wall at the Burj Khalifa podium, lit at dusk"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20 text-white sm:p-8 sm:pt-24">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">Prior experience</p>
              <p className="mt-1 text-lg font-semibold">Burj Khalifa Development, Dubai</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + figures */}
      <section className="shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading eyebrow="01 / Overview" title="Specialist façade engineering for challenging buildings." className="lg:col-span-6" />
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted lg:col-span-6 lg:pt-10">
            <p>
              RED supports architects, developers and contractors across the whole building envelope lifecycle:
              system concepts, performance engineering, documentation, BIM, mock-ups and site quality assurance.
            </p>
            <p>
              Our leadership brings more than two decades on landmark projects in the UAE, Qatar, Saudi Arabia,
              Malaysia, Europe and beyond, from supertall unitised curtain walls to structural glass and acoustic
              domes.
            </p>
          </div>
        </div>
        <dl className="mt-16 grid border-t border-line sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col border-b border-line py-8 sm:border-b-0 sm:py-10 sm:pr-8 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-8">
              <dt className="text-sm font-semibold text-ink">{stat.label}</dt>
              <dd className="order-first text-6xl font-bold tracking-[-0.04em] text-red sm:text-7xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-subtle">{experienceNote}</p>
      </section>

      {/* Services */}
      <section className="bg-paper-2">
        <div className="shell py-20 sm:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="02 / Services" title="Technical support across the building envelope." />
            <Link href="/services" className="link-arrow shrink-0">
              All services <ArrowRight size={16} />
            </Link>
          </div>
          <ol className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <li key={service.title} className="group bg-paper-2 p-7 transition-colors hover:bg-white sm:p-8">
                <span className="text-sm font-bold text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured projects */}
      {featured.length > 0 && (
        <section className="shell py-20 sm:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="03 / Project experience" title="Landmark architecture, complex envelopes.">
              Selected prior professional experience of RED leadership.
            </SectionHeading>
            <Link href="/projects" className="link-arrow shrink-0">
              All projects <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Methodology */}
      <section className="bg-night text-white">
        <div className="shell py-20 sm:py-28">
          <p className="eyebrow">04 / Methodology</p>
          <h2 className="section-title mt-4 max-w-3xl">From concept to delivery.</h2>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-white/65">
            Stage-based engineering with clear technical deliverables and review gates.
          </p>
          <ol className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {methodology.map((stage, i) => (
              <li key={stage.title} className="bg-night p-6 lg:min-h-56">
                <span className="inline-flex size-9 items-center justify-center bg-red text-sm font-bold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg font-bold">{stage.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership teaser */}
      <section className="shell py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden border border-line bg-white lg:col-span-5">
            <Image
              src="/images/work/classical-study.jpg"
              alt="Hand sketch: classical architectural study by Crisanto Fadel"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain p-6"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <p className="eyebrow">05 / Leadership</p>
            <h2 className="section-title mt-4">{leader.name}</h2>
            <p className="mt-2 font-semibold text-ink-2">{leader.title}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {leader.credentials.map((c) => (
                <li key={c.short} title={c.long} className="border border-line px-2.5 py-1 text-xs font-semibold tracking-wide text-ink-2">
                  {c.short}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted">{leader.bio[0]}</p>
            <Link href="/about" className="link-arrow mt-8">
              About RED and our team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Insights */}
      {publications.length > 0 && (
        <section className="border-t border-line">
          <div className="shell py-20 sm:py-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading eyebrow="06 / Knowledge" title="Engineering informed by research." />
              <Link href="/insights" className="link-arrow shrink-0">
                All publications <ArrowRight size={16} />
              </Link>
            </div>
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {publications.slice(0, 4).map((pub) => (
                <li key={pub.id}>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[4rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[6rem_1fr_8rem_auto]"
                  >
                    <span className="text-sm font-semibold text-red tabular-nums">{pub.year}</span>
                    <span className="text-lg leading-snug font-semibold tracking-tight transition-colors group-hover:text-red">
                      {pub.title}
                    </span>
                    <span className="hidden text-sm text-subtle sm:block">{pub.outlet}</span>
                    <ArrowUpRight className="text-subtle transition-colors group-hover:text-red" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
