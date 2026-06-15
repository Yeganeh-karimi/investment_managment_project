import { FingerprintPattern } from "lucide-react";
import React from "react";
import CompleteInformationCustomTitle from "../../../ui/CompleteInformationCustomTitle";
import AuthenticationStatusSwitch from "./AuthenticationStatusSwitch";

const AuthenticationStatus: React.FC = () => {
  return (
    <section aria-labelledby="auth-status-heading">
      <h2 id="auth-status-heading" className="sr-only">
        وضعیت احراز هویت
      </h2>
      <CompleteInformationCustomTitle
        title="وضعیت احراز هویت"
        icon={<FingerprintPattern aria-hidden="true" />}
      />

      <AuthenticationStatusSwitch status="pending" />
    </section>
  );
};

export default AuthenticationStatus;
