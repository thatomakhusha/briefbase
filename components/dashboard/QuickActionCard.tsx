import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type QuickActionCardProps = {
    href: string;
    icon: LucideIcon;
    title: string;
    description: string;
};

const QuickActionCard = ({
    href,
    icon: Icon,
    title,
    description,
}: QuickActionCardProps) => {
    return (
        <Link
            href={href}
            className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition hover:border-primary"
        >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 transition group-hover:bg-primary-hover ">
                <Icon className="h-5 w-5 text-primary transition group-hover:text-white" />
            </div>

            <div>
                <p className="font-semibold text-[0.85rem]">
                    {title}
                </p>

                <p className="mt-1 text-[0.75rem] text-text-secondary">
                    {description}
                </p>
            </div>

            <ArrowUpRight
                className="ml-auto h-4 w-4 text-text-secondary transition group-hover:text-primary"
            />
        </Link>
    );
};

export default QuickActionCard;