export function InvestmentProjectAmount() {
  return (
    <div className="bg-white rounded-2xl border border-neutral-border shadow-sm p-6 md:p-8 flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <h3 className="text-lg font-bold text-text-main">مبلغ سرمایه‌گذاری</h3>
          <div className="flex items-center gap-1.5 text-text-secondary text-sm bg-background-light px-3 py-1.5 rounded-lg border border-neutral-border/50">
            <span>موجودی: </span>
            <span className="font-mono text-text-main font-bold">125,000,000</span>
            <span>تومان</span>
          </div>
        </div>

        <div className="relative group mt-2">
          <label className="absolute -top-3 right-4 bg-white px-2 text-xs font-medium text-primary transition-colors">
            مبلغ به تومان
          </label>
          <div className="relative flex items-center">
            <input
              className="block w-full rounded-xl border-neutral-border py-4 pr-4 pl-16 text-right text-2xl font-bold text-text-main shadow-sm ring-1 ring-inset ring-neutral-border placeholder:text-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary focus:border-primary sm:leading-6 font-mono outline-none transition-all"
              id="investment-amount"
              placeholder="0"
              type="number"
              defaultValue="10000000"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <span className="text-gray-400 font-medium">تومان</span>
            </div>
          </div>
          <div className="mt-2 flex justify-between items-center text-[11px] text-text-secondary">
            <span className="font-mono">Min: 1,000,000</span>
            <span className="font-mono">Max: 50,000,000</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="w-full px-2">
            <input
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              max="50000000"
              min="1000000"
              step="500000"
              type="range"
              defaultValue="10000000"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 rounded-full border border-neutral-border bg-white text-xs font-medium text-text-secondary hover:border-primary hover:text-primary transition-all hover:bg-primary/5">
              + ۱ میلیون
            </button>
            <button className="px-4 py-2 rounded-full border border-neutral-border bg-white text-xs font-medium text-text-secondary hover:border-primary hover:text-primary transition-all hover:bg-primary/5">
              + ۵ میلیون
            </button>
            <button className="px-4 py-2 rounded-full border border-neutral-border bg-white text-xs font-medium text-text-secondary hover:border-primary hover:text-primary transition-all hover:bg-primary/5">
              + ۱۰ میلیون
            </button>
            <button className="px-4 py-2 rounded-full border border-neutral-border bg-white text-xs font-medium text-text-secondary hover:border-primary hover:text-primary transition-all hover:bg-primary/5">
              حداکثر
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-8 border-t border-neutral-border">
        <div className="flex gap-3 items-start p-4 bg-background-light/30 rounded-xl mb-2">
          <div className="flex h-6 items-center">
            <input
              className="h-5 w-5 rounded border-neutral-border text-primary focus:ring-primary cursor-pointer transition-all"
              id="terms"
              name="terms"
              type="checkbox"
            />
          </div>
          <div className="text-sm leading-6">
            <label className="font-bold text-text-main cursor-pointer hover:text-primary transition-colors">
              شرایط و قوانین را می‌پذیرم
            </label>
            <p className="text-text-secondary mt-1 text-xs">
              با پرداخت این مبلغ، شما قرارداد مشارکت در ساخت پروژه آلفا را امضا می‌کنید و نسبت به عواید آن سهیم خواهید بود.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}