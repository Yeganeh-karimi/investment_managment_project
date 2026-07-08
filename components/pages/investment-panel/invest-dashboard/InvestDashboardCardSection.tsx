import DashboardCard from "./InvestDashboardCard";
import { dashboardCardsData } from "@/lib/constants/invetment-panel/invest-dashboard/investDashboardCard";

export default function DashboardCards(){
    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {
                dashboardCardsData.map((card)=> (
                    <DashboardCard
                        key={card.title}
                        {...card}
                    />
                ))
            }
        </section>
    );

}