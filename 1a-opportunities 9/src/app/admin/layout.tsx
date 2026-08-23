import Link from "next/link";
import { requireRole } from "@/lib/auth/helpers";
import { signOut } from "@/auth";
import { getMyNotifications } from "@/lib/actions/notifications";
import NotificationBell from "@/components/NotificationBell";

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/students", label: "Students" },
  { href: "/admin/schools", label: "Schools" },
  { href: "/admin/opportunities", label: "Opportunities" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/companies", label: "Companies" },
  { href: "/admin/payouts", label: "Payouts" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  const notifications = await getMyNotifications();

  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-900">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/admin" className="font-bold tracking-tight">
            1A <span className="text-lime-400">Admin</span>
          </Link>
          <div className="flex items-center gap-3">
            <NotificationBell initialNotifications={notifications} />
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button className="text-sm text-neutral-500 hover:text-white">Abmelden</button>
            </form>
          </div>
        </div>
        <nav className="max-w-6xl mx-auto px-6 flex gap-5 text-sm text-neutral-400 overflow-x-auto pb-3">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-white whitespace-nowrap">
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
