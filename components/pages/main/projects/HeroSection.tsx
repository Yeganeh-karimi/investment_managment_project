import { Download, Monitor } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="border-b border-border bg-surface py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <div className="flex flex-col gap-2">

            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Monitor className="h-5 w-5" />
              <span>فرصت‌های سرمایه‌گذاری</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-text-main md:text-4xl">
              لیست پروژه‌های فعال
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-text-muted">
              دسترسی مستقیم به فرصت‌های سرمایه‌گذاری تأیید شده در صنایع
              زیرساختی و دانش‌بنیان.
            </p>

          </div>

          <button
            className="
              flex items-center gap-2
              rounded-lg border border-border
              bg-white px-4 py-2
              text-sm font-medium
              transition-all
              hover:bg-gray-50
              hover:text-primary
            "
          >
            <Download className="h-4 w-4" />
            دانلود گزارش‌ها
          </button>

        </div>
      </div>
    </section>
  );
}