export function ProfitCalculationCard() {
  return (
    <div className="bg-white rounded-2xl border border-neutral-border shadow-sm p-6 sticky top-6">
      <div className="flex items-center gap-2 mb-6">
        <h3 className="text-lg font-bold text-text-main">محاسبه سود</h3>
      </div>
      
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center py-2 border-b border-dashed border-neutral-border/50">
          <span className="text-text-secondary text-xs">مبلغ اصل سرمایه</span>
          <span className="font-bold text-text-main font-mono text-sm">10,000,000</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-dashed border-neutral-border/50">
          <span className="text-text-secondary text-xs">نرخ سود سالانه</span>
          <span className="font-bold text-text-main font-mono text-sm">24%</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-dashed border-neutral-border/50">
          <span className="text-text-secondary text-xs">سود تخمینی (۱۲ ماه)</span>
          <span className="font-bold text-primary font-mono text-sm">+ 2,400,000</span>
        </div>
      </div>

      <div className="mt-6 bg-background-light rounded-xl p-4 border border-neutral-border flex flex-col gap-1 items-center justify-center text-center">
        <span className="text-text-secondary text-[10px] font-bold uppercase tracking-wide">مجموع دریافتی تخمینی</span>
        <span className="text-2xl font-black text-text-main font-mono mt-1">12,400,000</span>
        <span className="text-text-secondary text-xs mt-1">تومان</span>
      </div>

      <div className="mt-6">
        <button className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-lg py-4 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
          <span>پرداخت و امضای قرارداد</span>
        </button>
        <div className="flex justify-center items-center gap-2 mt-4 text-[10px] text-text-secondary">
          <span className="material-symbols-outlined text-[14px]">lock</span>
          <span>درگاه پرداخت امن شاپرک</span>
        </div>
      </div>
    </div>
  );
}