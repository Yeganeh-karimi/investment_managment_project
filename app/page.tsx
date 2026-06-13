
import AboutPlatformSection from "@/components/pages/home/about-platform/AboutPlatformSection"
import FeaturedProjects from "@/components/pages/home/featured-projects/FeaturedProjects"
import Hero from "@/components/pages/home/hero/Hero"
import InvestmentStepsSection from "@/components/pages/home/InvestmentSteps/InvestmentStepsSection"
import PlatformStatsSection from "@/components/pages/home/PlatformStats/PlatformStatsSection"
import StatsSection from "@/components/pages/home/StatsSection"
import Logo from "@/components/ui/Logo"

export default function Page() {

    return <div className="p-4">


        <Hero />
        <StatsSection />
        <FeaturedProjects />
        <AboutPlatformSection />
        <PlatformStatsSection />
        <InvestmentStepsSection />

    </div>
}