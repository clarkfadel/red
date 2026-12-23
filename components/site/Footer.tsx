import Link from "next/link";
import { cacheLife } from "next/cache";
import { Linkedin, Mail, MapPin, Phone } from "@/components/icons";
import { Logo } from "@/components/site/Logo";
import { company, experienceNote, nav } from "@/lib/content";
import { getSiteSettings } from "@/lib/data";
import { telHref } from "@/lib/utils";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="bg-night text-white/70">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          <Logo tone="white" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
            {company.expansion}. Specialist façade design, engineering and consultancy for challenging
            buildings across regional and international markets.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Explore</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Project enquiries</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {settings.projectsEmail && (
              <li>
                <a href={`mailto:${settings.projectsEmail}`} className="inline-flex items-center gap-3 break-all hover:text-white">
                  <Mail className="shrink-0 text-red" />
                  {settings.projectsEmail}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-3 break-all hover:text-white">
                  <Mail className="shrink-0 text-red" />
                  {settings.email}
                </a>
              </li>
            )}
            {settings.phone && (
              <li>
                <a href={telHref(settings.phone)} className="inline-flex items-center gap-3 hover:text-white">
                  <Phone className="shrink-0 text-red" />
                  {settings.phone}
                </a>
              </li>
            )}
            {settings.location && (
              <li className="inline-flex items-center gap-3">
                <MapPin className="shrink-0 text-red" />
                {settings.location}
              </li>
            )}
            {settings.linkedinUrl && (
              <li>
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-white"
                >
                  <Linkedin className="shrink-0 text-red" />
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs leading-relaxed text-white/50 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">{experienceNote}</p>
          <div className="flex shrink-0 gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <span>
              © <CurrentYear /> {company.name}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
