// app/(investment-panel)/invest-setting/page.tsx

import Card from "@/components/ui/Card"; 

export default function InvestSettingPage() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Card
          data={{
            title: "سود در انتظار",
            value: "۱۲,۵۰۰,۰۰۰",
            unit: "تومان"
          }}
          mapping={{
            title: 'title',
            value: 'value',
            unit: 'unit'
          }}
        />

        <Card
          data={{
            title: "موجودی کل",
            value: "۱۲۵,۰۰۰,۰۰۰",
            unit: "تومان"
          }}
          mapping={{
            title: 'title',
            value: 'value',
            unit: 'unit'
          }}
        />
      </div>
    </div>
  );
}