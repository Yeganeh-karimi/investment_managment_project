// pages/investment.tsx یا هر جای دیگه
import Card from '@/components/ui/Card';

export default function InvestmentPage() {
  const investmentData = {
    title: "مبلغ سرمایه‌گذاری",
    balance: "125,000,000",
    balanceUnit: "تومان",
    amount: "10,000,000",
    min: "1,000,000",
    max: "50,000,000",
    termsText: "با پرداخت این مبلغ، شما قرارداد مشارکت در ساخت پروژه آلفا را امضا می‌کنید.",
    walletIcon: null // میتونی آیکون از lucide-react وارد کنی
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      <div className="lg:col-span-2">
        <Card
          data={investmentData}
          mapping={{
            title: "title",
            value: "amount",
            unit: "balanceUnit"
          }}
          renderTitle={(title, icon) => (
            <div className="flex justify-between items-center w-full">
              <h3 className="text-lg font-bold">{title}</h3>
              <div className="flex items-center gap-1 text-sm bg-gray-50 px-3 py-1.5 rounded-lg">
                <span>موجودی: {investmentData.balance} تومان</span>
              </div>
            </div>
          )}
          renderValue={(value, unit) => (
            <div className="w-full">
              <label className="text-xs font-medium">مبلغ به تومان</label>
              <input 
                type="number" 
                defaultValue={String(value)}
                className="w-full rounded-xl border p-4 text-2xl font-bold mt-2"
              />
              <div className="flex justify-between text-xs mt-2">
                <span>Min: {investmentData.min}</span>
                <span>Max: {investmentData.max}</span>
              </div>
            </div>
          )}
          renderFooter={(data, icon) => (
            <div className="w-full mt-2">
              <input 
                type="range" 
                max="50000000" 
                min="1000000" 
                step="500000" 
                defaultValue="10000000"
                className="w-full mb-4"
              />
              
              <div className="flex gap-2 mb-4">
                <button className="px-4 py-2 rounded-full border text-sm">+ ۱ میلیون</button>
                <button className="px-4 py-2 rounded-full border text-sm">+ ۵ میلیون</button>
                <button className="px-4 py-2 rounded-full border text-sm">+ ۱۰ میلیون</button>
                <button className="px-4 py-2 rounded-full border text-sm">حداکثر</button>
              </div>

              <div className="flex gap-3 items-start pt-4 border-t">
                <input type="checkbox" id="terms" className="mt-1" />
                <div>
                  <label htmlFor="terms" className="font-bold">شرایط و قوانین را می‌پذیرم</label>
                  <p className="text-xs text-gray-500">{investmentData.termsText}</p>
                </div>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}