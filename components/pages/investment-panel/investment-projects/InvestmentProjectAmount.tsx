import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import Card from "@/components/ui/Card";
import { toPersianNumber } from "@/lib/utils/Numberformat";

export function InvestmentProjectAmount() {
  const investmentData = {
    title: 'مبلغ سرمایه‌گذاری',
    value: 10000000,
    unit: 'تومان',
    balance: 125000000,
    minAmount: 1000000,
    maxAmount: 50000000
  };

  const quickButtons = [
    { label: '+ ۱ میلیون', amount: 1000000 },
    { label: '+ ۵ میلیون', amount: 5000000 },
    { label: '+ ۱۰ میلیون', amount: 10000000 },
  ];

  return (
    <Card<typeof investmentData>
      data={investmentData}
      mapping={{
        title: 'title',
        value: 'value',
        unit: 'unit'
      }}
      renderTitle={(title) => (
        <div className="flex justify-between items-center w-full flex-wrap gap-2">
          <h3 className="text-lg font-bold text-text-main">{title}</h3>
          <div className="flex items-center gap-1.5 text-primary text-sm bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            <span>موجودی: </span>
            <span className="text-text-main font-bold">
              {toPersianNumber(investmentData.balance)}
            </span>
            <span>تومان</span>
          </div>
        </div>
      )}
      renderValue={(value, unit) => (
        <div className="relative group mt-8">
          <Label className="absolute -top-3 right-4 bg-white px-2 text-xs font-medium text-primary transition-colors -mt-2">
            مبلغ به تومان
          </Label>
          <div className="relative flex items-center">
            <Input
              className="block w-full rounded-xl py-2 pr-4 pl-16 text-right text-2xl font-bold shadow-sm ring-0 placeholder:text-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary  border-gray-200 focus:border-primary sm:leading-6 outline-none transition-all"
              placeholder="0"
              type="number"
              defaultValue={value as number}
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <span className="text-gray-400 font-medium">{unit}</span>
            </div>
          </div>
          <div className="mt-2 flex justify-between items-center text-[11px] text-text-secondary">
            <span>Min: {toPersianNumber(investmentData.minAmount)}</span>
            <span>Max: {toPersianNumber(investmentData.maxAmount)}</span>
          </div>
        </div>
      )}
      renderFooter={() => (
        <div className="w-full mt-4 space-y-6">
          <div className="w-full px-2">
            {/*slider*/}
          </div>
          
          <div className="flex flex-wrap gap-2">
            {quickButtons.map((btn) => (
              <Button 
                key={btn.label}
                variant="outline"
                className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-xs font-medium text-primary hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                {btn.label}
              </Button>
            ))}
            <Button 
              variant="outline"
              className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-xs font-medium text-primary hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
            >
              حداکثر
            </Button>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <div className="flex gap-3 items-start p-4 rounded-xl">
              <div className="flex h-6 items-center">
                <Checkbox id="terms" className="border border-gray-300" />
              </div>
              <div className="text-sm leading-6">
                <Label 
                  htmlFor="terms"
                  className="font-bold text-text-main cursor-pointer transition-colors"
                >
                  شرایط و قوانین را می‌پذیرم
                </Label>
                <p className="text-gray-800 mt-3 text-xs">
                  با پرداخت این مبلغ، شما قرارداد مشارکت در ساخت پروژه آلفا را امضا می‌کنید و نسبت به عواید آن سهیم خواهید بود.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    />
  );
}