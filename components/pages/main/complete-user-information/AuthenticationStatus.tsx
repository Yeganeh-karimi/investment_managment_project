import { FingerprintPattern, TriangleAlert } from "lucide-react";
import React from "react";
import CompleteInformationCustomTitle from "./CompleteInformationCustomTitle";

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
      <div
        className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col md:flex-row items-start md:items-center gap-4 justify-between"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex items-center gap-4">
          <div
            className="size-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-2xl">
              <TriangleAlert />
            </span>
          </div>
          <div>
            <h3 className="font-bold text-text-main mb-1">تکمیل نشده</h3>
            <p className="text-sm text-text-secondary">
              برای دسترسی به امکانات سرمایه‌گذاری، پروفایل شما باید تأیید شود.
            </p>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-100 whitespace-nowrap mt-2 md:mt-0"
          aria-label="نیاز به اقدام"
        >
          <span
            className="size-2 rounded-full bg-red-500 animate-pulse"
            aria-hidden="true"
          />
          نیاز به اقدام
        </span>
      </div>
    </section>
  );
};

export default AuthenticationStatus;
