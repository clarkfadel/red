import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { company } from "@/lib/content";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How RED Façade Engineering handles the details you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy notice.">
        How {company.name} handles the details you send us through this website.
      </PageHeader>
      <article className="shell max-w-3xl py-16 sm:py-20">
        <div className="space-y-10 text-[1.02rem] leading-relaxed text-ink-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-ink [&_p]:mt-3">
          <section>
            <h2>What we collect</h2>
            <p>
              When you send an enquiry we store the details you enter in the form: your name, email address, and,
              if you choose to give them, your phone number, company, the service you need, the project location
              and your message. We do not use analytics or advertising cookies. The site sets one cookie only for
              staff who sign in to manage it.
            </p>
          </section>
          <section>
            <h2>Why we use it</h2>
            <p>
              We use your details only to reply to your enquiry and to discuss the project you described. We do not
              sell your details, share them for marketing or add you to a mailing list.
            </p>
          </section>
          <section>
            <h2>How long we keep it</h2>
            <p>
              We keep enquiries for as long as they are useful for the conversation or the project that follows,
              and delete them when they are no longer needed. You can ask us to delete yours at any time.
            </p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>
              You can ask to see, correct or delete the details we hold about you.
              {settings.email ? (
                <>
                  {" "}
                  Email{" "}
                  <a href={`mailto:${settings.email}`} className="font-semibold text-red underline-offset-2 hover:underline">
                    {settings.email}
                  </a>{" "}
                  and we will respond promptly.
                </>
              ) : (
                " Contact us through the enquiry form and we will respond promptly."
              )}
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
