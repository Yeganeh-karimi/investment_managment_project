import { Button } from "@/components/ui/button";
import Card from "@/components/ui/Card";
import { toPersianNumber } from "@/lib/utils/Numberformat";

export function ProfitCalculationCard() {
  const profitData = {
    title: 'محاسبه سود',
    capital: 10000000,
    rate: '24%',
    estimatedProfit: '+ 2,400,000',
    total: 12400000
  };
  
  const detailItems = [
    { label: 'مبلغ اصل سرمایه', value: toPersianNumber(profitData.capital), isProfit: false },
    { label: 'نرخ سود سالانه', value: toPersianNumber(parseInt(profitData.rate)) + '%', isProfit: false },
    { label: 'سود تخمینی (۱۲ ماه)', value: '+ ' + toPersianNumber(parseInt(profitData.estimatedProfit.replace(/[^0-9]/g, ''))), isProfit: true }
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-50 shadow-md p-6 sticky">
      <Card 
        data={profitData} 
        mapping={{
          title: 'title', 
          value: 'total'
        }}
        className="border-none shadow-none p-0"
        renderTitle={(title) => (
          <h3 className="text-lg font-bold text-text-main">{title}</h3>
        )}
        renderValue={() => (
          <>
            <div className="flex flex-col gap-4">
              {detailItems.map((item, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-dashed border-gray-200"
                >
                  <span className="text-text-secondary text-xs">{item.label}</span>
                  <span className={`font-bold text-sm ${item.isProfit ? 'text-primary' : 'text-text-main'}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-primary-50 rounded-xl p-4 border border-gray-200 flex flex-col gap-1 items-center justify-center text-center">
              <span className="text-text-main text-[10px] font-bold uppercase tracking-wide">
                مجموع دریافتی تخمینی
              </span>
              <span className="text-2xl font-black text-text-main mt-1">
                {toPersianNumber(profitData.total)}
              </span>
              <span className="text-primary text-xs mt-1">تومان</span>
            </div>
          </>
        )}
      />

      <div className="mt-1">
        <Button 
          className="w-full bg-primary text-white font-bold text-lg py-8 px-2 rounded-xl shadow-lg transition-all transform flex items-center justify-center gap-2" 
          size="lg"
        >
          <span>پرداخت و امضای قرارداد</span>
        </Button>
        <div className="flex justify-center items-center gap-2 mt-4 text-[10px] text-text-secondary">
          <span>درگاه پرداخت امن شاپرک</span>
        </div>
      </div>
    </div>
  );
}