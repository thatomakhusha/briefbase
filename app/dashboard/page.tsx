import { redirect } from "next/navigation";
import { getCurrentUser } from "@/actions/server-auth";

import DashboardContainer from "@/components/dashboard/layout/DashboardContainer";

import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import SearchBar from "@/components/dashboard/SearchBar";
import QuickActions from "@/components/dashboard/QuickActions";

export default async function DashboardPage() {
    const { data: { user } } = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const fullName = user.user_metadata.full_name;
    const firstName = fullName.split(" ")[0];

    const hour = new Date().getHours();

    let greeting = "Good evening";

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 18) {
        greeting = "Good afternoon";
    }
    return (
        <DashboardContainer>
            <WelcomeCard
                firstName={firstName}
                greeting={greeting}
            />
            <StatsCard/>
            <SearchBar/>
            <QuickActions />
        </DashboardContainer>
        
        
    );
}