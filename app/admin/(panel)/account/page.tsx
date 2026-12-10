import type { Metadata } from "next";
import { deleteAdmin } from "@/app/admin/actions/account";
import { ConfirmButton } from "@/components/admin/buttons";
import { AdminHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDateTime } from "@/lib/utils";
import { AddAdminForm, PasswordForm } from "./AccountForms";

export const metadata: Metadata = { title: "Account & admins" };

export default async function AccountPage() {
  const me = await requireAdmin();
  const admins = await db.adminUser.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, lastLoginAt: true },
  });

  return (
    <>
      <AdminHeader title="Account & admins" description="Change your password and choose who can manage the website." />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-line bg-white lg:self-start">
          <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Change your password</h2>
          <div className="p-5 sm:p-6">
            <PasswordForm />
          </div>
        </section>

        <div className="space-y-6">
          <section className="border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">People who can sign in</h2>
            <ul className="divide-y divide-line">
              {admins.map((a) => (
                <li key={a.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">
                      {a.name} {a.id === me.id && <span className="text-xs font-normal text-subtle">(you)</span>}
                    </p>
                    <p className="truncate text-sm text-muted">{a.email}</p>
                    <p className="text-xs text-subtle">
                      {a.lastLoginAt ? `Last signed in ${formatDateTime(a.lastLoginAt)}` : "Has not signed in yet"}
                    </p>
                  </div>
                  {a.id !== me.id && admins.length > 1 && (
                    <ConfirmButton
                      action={deleteAdmin.bind(null, a.id)}
                      confirm={`Remove ${a.name}? They will no longer be able to sign in.`}
                      className="btn-danger min-h-0 px-3 py-1.5 text-xs"
                      pendingText="Removing…"
                    >
                      Remove
                    </ConfirmButton>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Add an admin</h2>
            <div className="p-5 sm:p-6">
              <AddAdminForm />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
