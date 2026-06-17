"use client"
export default function PaymentResult() {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden max-w-2xl mx-auto">
      {/* Header */}
      <div className="p-6 pb-3 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-primart flex items-center justify-center mb-4">
          <span className=" text-4xl text-active-purple">
            
          </span>
        </div>
        <h2 className="text-2xl font-bold text-text-main mb-2">پرداخت با موفقیت انجام شد</h2>
        <p className="text-md text-gray-700">تراکنش شما ثبت و مبلغ مورد نظر به کیف پول سرمایه گذاری شما افزوده گردید.</p>
      </div>

   
      {/* Body */}
      <div className="p-4 pt-2 mt-6">
        <div className="flex flex-col gap-3">
          {/* Amount */}
          <div className="flex justify-between items-center p-3 bg-background-light rounded-sm border border-dashed border-gray-200">
            <span className="text-text-sub text-sm font-medium">مبلغ پرداخت شده</span>
            <div className="flex items-center gap-1">
              <span className="text-lg font-bold text-text-main">۵۰,۰۰۰,۰۰۰</span>
              <span className="text-xs text-text-sub font-medium">ریال</span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            <div className="flex flex-col p-2 border-l border-gray-100">
              <span className="text-xs text-text-sub">کد رهگیری</span>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-sm font-medium text-text-main dir-ltr">TRX-982140</span>
                <button className="text-primary hover:text-primary-hover p-0.5 rounded hover:bg-primary/5">
                  <span className="material-symbols-outlined text-base">content_copy</span>
                </button>
              </div>
            </div>
            <div className="flex flex-col p-2">
              <span className="text-xs text-text-sub">زمان پرداخت</span>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-text-sub text-sm">schedule</span>
                <span className="text-sm font-medium text-text-main dir-ltr">1402/08/10 - 12:30</span>
              </div>
            </div>
            <div className="flex flex-col p-2 border-l border-gray-100">
              <span className="text-xs text-text-sub">درگاه پرداخت</span>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-text-sub text-sm">account_balance</span>
                <span className="text-sm font-medium text-text-main">بانک ملت</span>
              </div>
            </div>
            <div className="flex flex-col p-2">
              <span className="text-xs text-text-sub">شماره کارت</span>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-text-sub text-sm">credit_card</span>
                <span className="text-sm font-medium text-text-main dir-ltr">6104 **** **** 1234</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 p-4 border-t border-border-light flex gap-3 justify-center">
        <button className="bg-active-purple hover:bg-primary-hover text-white font-medium py-2 px-6 rounded-sm transition-all shadow-sm hover:shadow flex items-center gap-1 text-sm">
          <span>بازگشت به داشبورد</span>
          <span className="material-symbols-outlined text-sm rotate-180">arrow_right_alt</span>
        </button>
        <button className="bg-white border border-gray-300 text-text-main hover:bg-gray-50 font-medium py-2 px-6 rounded-sm transition-all flex items-center gap-1 text-sm">
          <span className="material-symbols-outlined text-base">print</span>
          <span>چاپ رسید</span>
        </button>
      </div>
    </div>
  );
}