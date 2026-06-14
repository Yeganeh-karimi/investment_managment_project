import CompleteUserInformationContainerForm from "@/components/pages/main/complete-user-information/CompleteUserInformationContainerForm";
import CompleteUserInformationHeader from "@/components/pages/main/complete-user-information/CompleteUserInformationHeader";
import Container from "@/components/ui/Container";

export default function CompleteUserInformation() {
  return (
    <Container className="max-w-[55%]">
      <CompleteUserInformationHeader />
      <CompleteUserInformationContainerForm />
    </Container>
  );
}
