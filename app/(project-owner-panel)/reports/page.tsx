import ReportFilterSection from "@/components/pages/project-owner-panel/reports/ReportFilterSection";
import Container from "@/components/ui/Container";
import StatisticsCards from "@/components/pages/project-owner-panel/reports/StatisticCardSection";
export default function Page(){
    return(
        <Container>
          <ReportFilterSection />
          <StatisticsCards />
        </Container>
    )
}