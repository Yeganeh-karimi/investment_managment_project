import AdminDashboardChart from "@/components/pages/admin/admin-dashboard/AdminDashboardChart";
import DashboardCard from "@/components/pages/admin/admin-dashboard/DashboardCard";
import Container from "@/components/ui/Container";
import { DASHBOARD_CARDS } from "@/lib/constants/admin/admin-dashboard/AdminDashboardCard";

export default function Page(){
    return(
        <Container>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
       {DASHBOARD_CARDS.map((card) => (
       <DashboardCard
        key={card.title}
        {...card}
    />
  ))}
</div>
<AdminDashboardChart />
        </Container>

    )

}