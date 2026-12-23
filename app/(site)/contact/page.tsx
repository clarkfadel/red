import type { Metadata } from "next";
import { Linkedin, Mail, MapPin, Phone } from "@/components/icons";
import { enquiryServices } from "@/lib/content";
import { getSiteSettings } from "@/lib/data";
import { telHref } from "@/lib/utils";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a façade engineering project with RED. Send an enquiry and we will reply by email.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-paper-2">
      <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-5">
          <p className="eyebrow animate-fade-up">Project enquiries</p>
          <h1 className="mt-5 animate-fade-up text-[2.6rem] leading-[1.02] font-bold tracking-[-0.035em] text-balance text-red [animation-delay:60ms] sm:text-6xl">
            Let’s engineer a better envelope.
          </h1>
          <p className="lead mt-6 animate-fade-up [animation-delay:120ms]">
            Tell us about your building, the façade systems involved and the stage you are at. We reply to every
            enquiry personally.
          </p>

          <ul className="mt-10 space-y-5 border-t border-line pt-8">
            {settings.projectsEmail && (
              <li className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center bg-white text-red">
                  <Mail />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">Projects</p>
                  <a href={`mailto:${settings.projectsEmail}`} className="font-medium break-all hover:text-red">
                    {settings.projectsEmail}
                  </a>
                </div>
              </li>
            )}
            {settings.email && (
              <li className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center bg-white text-red">
                  <Mail />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">{settings.projectsEmail ? "General" : "Email"}</p>
                  <a href={`mailto:${settings.email}`} className="font-medium break-all hover:text-red">
                    {settings.email}
                  </a>
                </div>
              </li>
            )}
            {settings.phone && (
              <li className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center bg-white text-red">
                  <Phone />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">Phone</p>
                  <a href={telHref(settings.phone)} className="font-medium hover:text-red">
                    {settings.phone}
                  </a>
                </div>
              </li>
            )}
            {settings.location && (
              <li className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center bg-white text-red">
                  <MapPin />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">Based in</p>
                  <p className="font-medium">{settings.location}</p>
                </div>
              </li>
            )}
            {settings.linkedinUrl && (
              <li className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center bg-white text-red">
                  <Linkedin />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">LinkedIn</p>
                  <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-red">
                    Follow RED on LinkedIn
                  </a>
                </div>
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm services={enquiryServices} />
        </div>
      </div>
    </section>
  );
}
