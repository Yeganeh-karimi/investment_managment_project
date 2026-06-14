import { UserRoundSearch } from "lucide-react";
import CompleteInformationCustomTitle from "./CompleteInformationCustomTitle";
import { VerifiedContactFields } from "./VerifiedContactFields";

export default function ContactInformation() {
  return (
    <>
      <CompleteInformationCustomTitle
        icon={<UserRoundSearch />}
        title="اطلاعات تماس"
      />
      <VerifiedContactFields />
    </>
  );
}
