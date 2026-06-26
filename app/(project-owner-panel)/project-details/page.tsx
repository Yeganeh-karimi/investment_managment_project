import ProjectDetailsHeader from "@/components/pages/project-owner-panel/project-details/ProjectDetailsHeader";
import ProjectDetailsInformation from "@/components/pages/project-owner-panel/project-details/ProjectDetailsInformation";
import ProjectDetailsSection from "@/components/pages/project-owner-panel/project-details/ProjectDetailsSection";
import Container from "@/components/ui/Container";

export default function Page(){
    return(
       <Container>
        <ProjectDetailsHeader />
        <ProjectDetailsInformation />
        <ProjectDetailsSection />
       </Container>
    )
}