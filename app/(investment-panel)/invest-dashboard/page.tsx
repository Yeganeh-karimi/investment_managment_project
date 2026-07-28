"use client"
import DashboardCards from "@/components/pages/investment-panel/invest-dashboard/InvestDashboardCardSection"
import Container from "@/components/ui/Container"
import PortfolioPerformanceChart from "@/components/pages/investment-panel/invest-dashboard/PortfolioPerformanceChart"
import { portfolioChartData } from "@/lib/constants/invetment-panel/invest-dashboard/portfolioChart"
import InvestDashboardTable from "@/components/pages/investment-panel/invest-dashboard/InvestDashboardTable"


export default function Page() {
   return (
      <Container>
         <DashboardCards />
         <PortfolioPerformanceChart
            data={portfolioChartData} />
         <InvestDashboardTable />
      </Container>
   )

}