import Sidebar from "@/components/dashboard/layout/Sidebar"
import Topbar from "@/components/dashboard/layout/Topbar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <Sidebar />

        <main className="flex-1 flex flex-col">
            <Topbar />
            {children}
        </main>
</div>
  );
}