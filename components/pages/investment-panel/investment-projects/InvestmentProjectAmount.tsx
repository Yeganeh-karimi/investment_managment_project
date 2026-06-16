
"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import { Input } from "@/components/ui/input";

export default function InvestmentProjectAmount() {
  const [amount, setAmount] = useState(10000000);
  
  const minAmount = 1000000;
  const maxAmount = 50000000;
  const step = 500000;

  const handleAmountChange = (value: number) => {
    const clampedValue = Math.min(maxAmount, Math.max(minAmount, value));
    const steppedValue = Math.floor(clampedValue / step) * step;
    setAmount(steppedValue);
  };

  const investmentData = {
    title: "مبلغ سرمایه‌گذاری",
    balance: "125,000,000",
    balanceUnit: "تومان",
    minAmount: "1,000,000",
    maxAmount: "50,000,000",
    termsText: "با پرداخت این مبلغ، شما قرارداد مشارکت در ساخت پروژه آلفا را امضا می‌کنید."
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mt-4 md:mt-6 px-3 md:px-0">
      <div className="lg:col-span-2">
        <Card
          data={investmentData}
          mapping={{ title: "title", value: "balance" }}
          renderTitle={(title) => (
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 w-full">
              <h3 className="text-base md:text-lg font-bold">{title}</h3>
              <div className="text-xs md:text-sm bg-gray-50 px-2 md:px-3 py-1 md:py-1.5 rounded-lg">
                موجودی: {investmentData.balance} {investmentData.balanceUnit}
              </div>
            </div>
          )}
          renderValue={() => (
            <div className="w-full">
              <label className="text-xs font-medium block mb-2 text-primary">
                مبلغ به تومان
              </label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => handleAmountChange(Number(e.target.value))}
                className="text-xl md:text-2xl font-bold h-12 md:h-14 px-3 md:px-4 rounded-xl"
              />
              <div className="flex justify-between text-xs mt-2">
                <span>حداقل: {investmentData.minAmount}</span>
                <span>حداکثر: {investmentData.maxAmount}</span>
              </div>
            </div>
          )}
          renderFooter={() => (
            <div className="w-full mt-2">
           {/*slider*/}
              

              <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4">
                {[1000000, 5000000, 10000000].map((increment) => (
                  <button
                    key={increment}
                    onClick={() => handleAmountChange(amount + increment)}
                    className="px-2 md:px-4 py-1.5 md:py-2 rounded-full border border-gray-200 text-xs md:text-sm bg-gray-50 transition-colors"
                  >
                    + {increment / 1000000} میلیون
                  </button>
                ))}
                <button
                  onClick={() => handleAmountChange(maxAmount)}
                  className="px-2 md:px-4 py-1.5 md:py-2 rounded-full border border-gray-200 text-xs md:text-sm bg-gray-50 transition-colors"
                >
                  حداکثر
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-start pt-4 border-t border-t-gray-200">
                <Input
                  type="checkbox"
                  id="terms"
                  className="w-4 h-4 mt-1"
                />
                <div>
                  <label htmlFor="terms" className="font-bold cursor-pointer text-sm md:text-base">
                    شرایط و قوانین را می‌پذیرم
                  </label>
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