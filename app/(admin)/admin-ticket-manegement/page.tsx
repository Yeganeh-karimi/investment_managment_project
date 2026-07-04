import { ChevronLeft, Eye, ChevronRight, TrendingUp, MinusCircle, PlusCircle, Printer } from "lucide-react"
export default function Page(){
    return(
       <div className="grid grid-cols-2 gap-6">
<div className="col-span-8 bg-white rounded-xl border border-[#dedbe6] overflow-hidden shadow-sm self-start">
<table className="w-full text-right border-collapse">
<thead>
<tr className="bg-background-light border-b border-[#dedbe6]">
<th className="p-4 text-xs font-bold text-[#6d608a]">نوع فعالیت</th>
<th className="p-4 text-xs font-bold text-[#6d608a]">شرح</th>
<th className="p-4 text-xs font-bold text-[#6d608a]">انجام دهنده</th>
<th className="p-4 text-xs font-bold text-[#6d608a]">زمان ثبت</th>
<th className="p-4 text-xs font-bold text-[#6d608a] text-center w-20">عملیات</th>
</tr>
</thead>
<tbody className="divide-y divide-[#f1f0f5]">
<tr className="hover:bg-background-light/50 transition-colors cursor-pointer group">
<td className="p-4">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-100">تغییر موجودی</span>
</td>
<td className="p-4 text-sm font-medium">به‌روزرسانی سقف برداشت روزانه</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="text-sm">رضا علوی</span>
</div>
</td>
<td className="p-4 text-xs font-medium text-[#6d608a] tracking-tight">۱۴۰۲/۰۸/۰۵ - ۱۴:۳۲:۱۰</td>
<td className="p-4 text-center">
<Eye />
</td>
</tr>
<tr className="bg-primary/5 border-r-4 border-r-primary transition-colors cursor-pointer group">
<td className="p-4">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[11px] font-bold border border-amber-100">تغییر تنظیمات</span>
</td>
<td className="p-4 text-sm font-bold">اصلاح نرخ کارمزد تراکنش‌ها</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="text-sm font-bold">علی محمدی</span>
</div>
</td>
<td className="p-4 text-xs font-bold text-primary tracking-tight">۱۴۰۲/۰۸/۰۵ - ۱۲:۰۵:۴۴</td>
<td className="p-4 text-center text-primary font-bold">
<Eye />
</td>
</tr>
<tr className="hover:bg-background-light/50 transition-colors cursor-pointer group">
<td className="p-4">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-700 text-[11px] font-bold border border-red-100">حذف کاربر</span>
</td>
<td className="p-4 text-sm font-medium">غیرفعال‌سازی دسترسی واحد نظارت</td>
<td className="p-4">
<div className="flex items-center gap-2">
<div className="size-6 rounded-full bg-[#6d608a]/20 text-[#6d608a] flex items-center justify-center text-[10px] font-bold">سم</div>
<span className="text-sm">سارا مقدم</span>
</div>
</td>
<td className="p-4 text-xs font-medium text-[#6d608a] tracking-tight">۱۴۰۲/۰۸/۰۴ - ۰۹:۱۵:۲۲</td>
<td className="p-4 text-center">
<Eye />
</td>
</tr>
</tbody>
</table>
<div className="p-4 flex items-center justify-between bg-white border-t border-[#f1f0f5]">
<span className="text-xs text-[#6d608a]">نمایش ۱۰ مورد از ۲،۴۵۶ لاگ ثبت شده</span>
<div className="flex items-center gap-1">
<button className="size-8 flex items-center justify-center rounded border border-[#f1f0f5] text-[#6d608a] hover:bg-background-light">
    <ChevronRight />
</button>
<button className="size-8 flex items-center justify-center rounded bg-primary text-white text-xs font-bold">۱</button>
<button className="size-8 flex items-center justify-center rounded border border-[#f1f0f5] text-[#6d608a] hover:bg-background-light text-xs font-bold">۲</button>
<button className="size-8 flex items-center justify-center rounded border border-[#f1f0f5] text-[#6d608a] hover:bg-background-light text-xs font-bold">۳</button>
<button className="size-8 flex items-center justify-center rounded border border-[#f1f0f5] text-[#6d608a] hover:bg-background-light">
    <ChevronLeft />
</button>
</div>
</div>
</div>
<div className="col-span-4 space-y-4">
<div className="bg-white rounded-xl border border-[#dedbe6] shadow-md overflow-hidden">
<div className="p-4 border-b border-[#f1f0f5] flex items-center justify-between bg-background-light/30">
<div className="flex items-center gap-2">
<TrendingUp />
<span className="text-sm font-bold">جزئیات رویداد</span>
</div>
<span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-bold tracking-tight">شناسه: #۸۸۴۲۹</span>
</div>
<div className="p-5 space-y-6">
<div className="space-y-4">
<div className="space-y-2">
<div className="flex items-center gap-2 text-[11px] font-bold text-red-600">
<MinusCircle />
<span>مقدار قبل (Before)</span>
</div>
<div className="p-3 bg-red-50/50 rounded-lg border border-red-100 font-mono text-xs text-[#131118] text-left" dir="ltr">
                                        "transaction_fee": 0.0025,<br/>
                                        "min_deposit": 5000000
                                    </div>
</div>
<div className="space-y-2">
<div className="flex items-center gap-2 text-[11px] font-bold text-amber-600">
<PlusCircle />
<span>مقدار بعد (After)</span>
</div>
<div className="p-3 bg-amber-50/50 rounded-lg border border-amber-100 font-mono text-xs text-[#131118] text-left" dir="ltr">
                                        "transaction_fee": <span className="bg-amber-200">0.0035</span>,<br/>
                                        "min_deposit": 5000000
                                    </div>
</div>
</div>
<hr className="border-[#f1f0f5]"/>
<div className="space-y-3">
<div className="flex justify-between items-center py-1 border-b border-[#f1f0f5]/50">
<span className="text-xs text-[#6d608a]">انجام دهنده:</span>
<span className="text-xs font-bold">علی محمدی (مدیر)</span>
</div>
<div className="flex justify-between items-center py-1 border-b border-[#f1f0f5]/50">
<span className="text-xs text-[#6d608a]">آدرس IP:</span>
<span className="text-xs font-mono font-bold tracking-tighter" dir="ltr">192.168.1.144</span>
</div>
<div className="flex justify-between items-center py-1 border-b border-[#f1f0f5]/50">
<span className="text-xs text-[#6d608a]">دستگاه / مرورگر:</span>
<span className="text-xs font-bold">Chrome (Windows 11)</span>
</div>
<div className="flex justify-between items-center py-1 border-b border-[#f1f0f5]/50">
<span className="text-xs text-[#6d608a]">ماژول منبع:</span>
<span className="text-xs font-bold text-primary">Core Configuration</span>
</div>
<div className="flex justify-between items-center py-1 border-b border-[#f1f0f5]/50">
<span className="text-xs text-[#6d608a]">زمان دقیق:</span>
<span className="text-xs font-mono font-bold text-[#131118]" dir="ltr">12:05:44:892 ms</span>
</div>
</div>
<button className="w-full py-2.5 border border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-lg text-sm font-bold flex items-center justify-center gap-2">
<Printer />
                                خروجی PDF این گزارش
                            </button>
</div>
</div>
<div className="bg-gradient-to-br from-primary to-[#b191f9] p-5 rounded-xl text-white shadow-lg shadow-primary/20 relative overflow-hidden group">
<div className="relative z-10">
<h4 className="text-sm font-bold mb-1">گواهی اصالت لاگ</h4>
<p className="text-[11px] opacity-90 leading-relaxed">این گزارش به صورت خودکار توسط ماژول امنیت امضا شده و غیرقابل تغییر می‌باشد.</p>
</div>
<span className="material-symbols-outlined absolute -bottom-2 -left-2 text-6xl opacity-20 rotate-12 group-hover:rotate-0 transition-transform">verified_user</span>
</div>
</div>
</div>
    )
}