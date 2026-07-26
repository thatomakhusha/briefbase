"use client";
import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
const Topbar = () => {
  const pathname = usePathname();
  const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/library": "Case Library",
    "/dashboard/bookmarks": "Saved Cases",
    "/dashboard/uploads": "Upload Summary",
    "/dashboard/profile": "Profile",
    "/dashboard/settings": "Settings",
    "/dashboard/downloads": "Downloads",
};
const title = pageTitles[pathname] ?? "Dashboard";
    return (
      <header className="h-13 border-b border-border bg-white flex items-center justify-between px-8">
        <div className="flex items-center gap-4">
          <p className="text-1xl font-semibold">
            {title}
          </p>
        </div>
        <div className="flex items-center gap-5">
          <button className="relative">
            <Bell size={18} />

            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-primary border-2 border-white" />
          </button>
        </div>
      </header>
    );
};

export default Topbar;