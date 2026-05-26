import Card from "@/components/ui/Card";
import { TrendingUp, Wallet } from "lucide-react";

export default function WalletCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div className="relative">
        <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-primary rounded-r-full z-10" />
        <Card 
          data={{
            title: "موجودی کل",
            value: "۱۲۵,۰۰۰,۰۰۰",
            unit: "تومان",
            icon: Wallet,
          }}
          mapping={{
            title: 'title',
            value: 'value',
            unit: 'unit',
            icon: 'icon'
          }}
          iconPosition="header"
        />
      </div>
        <Card
          data={{
            title: "سود در انتظار",
            value: "۱۲,۵۰۰,۰۰۰",
            unit: "تومان",
            icon: TrendingUp
          }}
          mapping={{
            title: 'title',
            value: 'value',
            unit: 'unit',
            icon: 'icon'
          }}
          iconPosition="header"
          className="p-4"
        />
      </div>
  
  );
}