import { UserRoundSearch } from "lucide-react";
import CompleteInformationCustomTitle from "../../../ui/CompleteInformationCustomTitle";
import { VerifiedContactFields } from "../../../ui/VerifiedContactFields";

interface ContactInformationProps {
  mobile: string;
}

export default function ContactInformation({
  mobile,
}: ContactInformationProps) {
  return (
    <>
      <CompleteInformationCustomTitle
        icon={<UserRoundSearch />}
        title="اطلاعات تماس"
      />

      <VerifiedContactFields mobile={mobile} />
    </>
  );
}
