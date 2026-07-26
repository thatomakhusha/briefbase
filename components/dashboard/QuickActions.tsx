import { Search, Upload, BookMarkedIcon } from "lucide-react";

import QuickActionCard from "./QuickActionCard";

const QuickActions = () => {
    return (
        <section className="mt-10">

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <QuickActionCard
                    href="/dashboard/library"
                    icon={Search}
                    title="Browse Cases"
                    description="Explore the full library"
                />

                <QuickActionCard
                    href="/dashboard/uploads"
                    icon={Upload}
                    title="Upload Summary"
                    description="Contribute to the community"
                />

                <QuickActionCard
                    href="/dashboard/bookmarks"
                    icon={BookMarkedIcon}
                    title="Saved Cases"
                    description="Review your bookmarks"
                />
            </div>
        </section>
    );
};

export default QuickActions;