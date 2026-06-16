import CompleteInformationCustomTitle from "@/components/ui/CompleteInformationCustomTitle";
import { EyeOff, Globe } from "lucide-react";
import { useFormContext } from "react-hook-form";

const PRIVACY_OPTIONS = [
  {
    value: "private",
    title: "خصوصی",
    description:
      "فقط دسترسی محدود برای نمایندگان مجاز امکان‌پذیر است. اطلاعات برای عموم قابل مشاهده نیست.",
    icon: EyeOff,
  },
  {
    value: "public",
    title: "آزاد",
    description:
      "دسترسی برای نمایندگان فروش و شرکای تجاری مجاز است. پروفایل عمومی خواهد بود.",
    icon: Globe,
  },
] as const;

const FIELD_NAME = "privacy_settings" as const;

export default function CompanyPrivacy() {
  const { register } = useFormContext();

  return (
    <>
      <CompleteInformationCustomTitle title="" icon={<Globe />} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PRIVACY_OPTIONS.map((option, index) => (
          <label key={option.value} className="cursor-pointer relative">
            <input
              {...register(FIELD_NAME)}
              className="peer sr-only"
              type="radio"
              value={option.value}
              defaultChecked={index === 0}
            />
            <div
              className="h-full p-5 rounded-xl border border-gray-200 hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all"
              role="presentation"
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  aria-hidden="true"
                  className="text-gray-400 peer-checked:text-primary"
                >
                  <option.icon />
                </span>
                <span className="font-bold text-text-main peer-checked:text-primary">
                  {option.title}
                </span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {option.description}
              </p>
            </div>
          </label>
        ))}
      </div>
    </>
  );
}
