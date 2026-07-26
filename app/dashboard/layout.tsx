import Sidebar from "@/components/dashboard/layout/Sidebar"
import Topbar from "@/components/dashboard/layout/Topbar"
import { getCurrentUser } from "@/actions/server-auth";

export default async  function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: { user } } = await getCurrentUser();

  const fullName = user?.user_metadata?.full_name ?? "User";
  const university = user?.user_metadata?.university ?? "University";

  const initials = fullName
      .split(" ")
      .map((name: string) => name[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
      <div className="flex min-h-screen">
        <Sidebar
            fullName={fullName}
            university={university}
            initials={initials}
        />

        <main className="flex-1 flex flex-col bg-[#F8F8F8]">
          <Topbar />
          {children}
        </main>
    </div>
  );
}