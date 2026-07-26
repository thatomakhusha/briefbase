"use client";

import { signOut } from "@/actions/auth";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { 
    Scale, 
    LayoutDashboard, 
    Search, 
    BookMarkedIcon, 
    Upload, 
    User, 
    Settings, 
    Download,
    LogOut,
    History 
} from "lucide-react";
type SidebarLink = {
    title: string;
    href: string;
    icon: LucideIcon;
};

const sidebarLinks: SidebarLink[] = [
    {
        icon: LayoutDashboard,
        href: "/dashboard",
        title: "Dashboard",
    },
    {
        icon: Search,
        href: "/dashboard/library",
        title: "Case Library",
    },
    {
        icon: BookMarkedIcon,
        href: "/dashboard/bookmarks",
        title: "Saved Cases",
    },
    {
        icon: Upload,
        href: "/dashboard/uploads",
        title: "Upload Summary",
    },
    {
        icon: User,
        href: "/dashboard/profile",
        title: "Profile",
    },
    {
        icon: Settings,
        href: "/dashboard/settings",
        title: "Settings",
    },
];
type SidebarProps = {
    fullName: string;
    university: string;
    initials: string;
};
const Sidebar = ({ fullName, university, initials }: SidebarProps) => {
    const pathname = usePathname();

    const handleSignOut = async () => {
        const result = await signOut();

        if (result.error) {
            console.error(result.error);
            return;
        }

        window.location.href = "/login";
    };

    return (
        <aside className="w-60 h-screen border-r border-border flex flex-col bg-white">
            <div className="px-6 border-b border-border pt-3">
                <Link href="/" aria-label="Verdict Home" className="flex items-center gap-3 mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
                        <Scale className="h-7 w-6 text-white"/>
                    </div>
                    <span className="font-logo text-[1.7rem] leading-none font-bold">
                        Verdict
                    </span>
                </Link>
            </div>
            <div className="flex-1 overflow-y-auto">
                <nav className="px-4 py-8 space-y-2">
                    {sidebarLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-gray-50
                                ${
                                    pathname === item.href
                                        ? "bg-red-50 text-primary!"
                                        : "text-text-secondary"
                                }
                            `}
                            >
                                <Icon size={17} />
                                <span>{item.title}</span>
                            </Link>
                        );
                    })}
                </nav>
                <div className="border-t border-border px-4 pt-4">
                    <p className="px-3  text-sm text-text-secondary text-[0.6rem] font-semibold mb-2">QUICK LINKS</p>
                    <Link href="/dashboard/downloads" className="flex items-center gap-3 rounded-xl px-3 py-2 font-semibold text-sm text-text-secondary transition hover:bg-gray-50 hover:text-text mb-2">
                        <div>
                            <Download size={17}/>
                        </div>
                        <span>
                            Downloads
                        </span>
                    </Link>
                    <Link href="/dashboard/downloads" className="flex items-center gap-3 rounded-xl px-3 py-2 font-semibold text-sm text-text-secondary transition hover:bg-gray-50 hover:text-text mb-2">
                        <div>
                            <History  size={17}/>
                        </div>
                        <span>
                            Recent
                        </span>
                    </Link>
                </div>
            </div>
            <div className="border-t border-border p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
                            {initials}
                        </div>
                        <div>
                            <p className="font-semibold text-sm">
                                {fullName}
                            </p>

                            <p className="text-xs text-text-secondary">
                                {university}
                            </p>
                        </div>
                        <div>
                            <button
                                onClick={handleSignOut}
                                className="font-semibold text-sm text-text-secondary hover:text-text transition"
                            >
                                <LogOut size={17} />
                            </button>
                            
                        </div>
                    </div>
                </div>
            </div>
        </aside>
  )
  
};

export default Sidebar;