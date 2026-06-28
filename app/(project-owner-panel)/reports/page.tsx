"use client"
import ProfitHeader from "@/components/pages/project-owner-panel/reports/ReportHeader";
import ReportFilterSection from "@/components/pages/project-owner-panel/reports/ReportFilterSection";
import Container from "@/components/ui/Container";
import StatisticsCards from "@/components/pages/project-owner-panel/reports/StatisticCardSection";
import ProjectComparisonChart from "@/components/pages/investment-panel/profit-report/ProjectComparisonChart";
import ProjectStatusChart from "@/components/pages/project-owner-panel/reports/ProjectStatusChart";
import { ReusableTable } from "@/components/ui/ReusableTable";
import { reportData } from "@/lib/constants/reports/ReportTable";
import { reportColumns } from "@/components/pages/project-owner-panel/reports/ReportTable";
export default function Page(){
    return(
        <div>
        <ProfitHeader />
        <ReportFilterSection />
        <StatisticsCards />
        <Container>
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ProjectComparisonChart />
            <ProjectStatusChart />
          </section>
           <ReusableTable
      title="جزئیات گزارش"
      data={reportData}
      columns={reportColumns}
    />
        </Container>
        </div>
    
    )
}