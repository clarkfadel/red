import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { mailConfigured } from "@/lib/mail";
import { SettingsForm } from "./SettingsForm";

export const metadata: Metadata = { title: "Site settings" };

export default async function SettingsPage() {
  await requireAdmin();
  const settings = await db.siteSettings.findUnique({ where: { id: 1 } });

  return (
    <>
      <AdminHeader
        title="Site settings"
        description="Contact details shown in the footer, on the contact page and in the privacy notice."
      />
      <section className="max-w-3xl border border-line bg-white p-5 sm:p-8">
        <SettingsForm
          values={{
            email: settings?.email ?? "",
            projectsEmail: settings?.projectsEmail ?? "",
            phone: settings?.phone ?? "",
            location: settings?.location ?? "",
            linkedinUrl: settings?.linkedinUrl ?? "",
            notifyEmail: settings?.notifyEmail ?? "",
          }}
          mailReady={mailConfigured()}
        />
      </section>
    </>
  );
}
