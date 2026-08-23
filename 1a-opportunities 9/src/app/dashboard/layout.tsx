import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { getMyNotifications } from "@/lib/actions/notifications";
import NotificationBell from "@/components/NotificationBell";

const NAV = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/dashboard/opportunities", label: "Opportunities", icon: "💼" },
  { href: "/dashboard/applications", label: "Bewerbungen", icon: "📋" },
  { href: "/dashboard/abikasse", label: "Abikasse", icon: "🎓" },
  { href: "/dashboard/profile", label: "Profil", icon: "👤" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role === "admin") redirect("/admin");
  if (session.user.role === "company") redirect("/company");

  const notifications = await getMyNotifications();

  return (
    <div className="min-h-screen pb-20 sm:pb-0">
      <header className="border-b border-neutral-900">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="font-bold tracking-tight">
            1A <span className="text-lime-400">Opportunities</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-neutral-400">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-white">
                {n.label}
              </Link>
            ))}
          </nav>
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
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>

      <nav className="sm:hidden fixed bottom-0 inset-x-0 border-t border-neutral-900 bg-neutral-950/95 backdrop-blur">
        <div className="flex justify-between px-2 py-2">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="flex-1 flex flex-col items-center gap-0.5 py-1 text-neutral-400">
              <span className="text-lg">{n.icon}</span>
              <span className="text-[10px]">{n.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
