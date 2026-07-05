import { Download, Filter } from "lucide-react"
export default function Page(){
    return(
        <div className="bg-neutral-surface rounded-lg border border-border-color shadow-sm overflow-hidden mb-8">
<div className="p-6 border-b border-border-color flex justify-between items-center">
<h4 className="text-lg font-black text-text-main">تراکنش‌های اخیر</h4>
<div className="flex gap-2 text-text-secondary">
<button className="p-1 hover:text-primary transition-colors">
<Filter />
</button>
<button className="p-1 hover:text-primary transition-colors">
<Download />
</button>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full text-sm text-right">
<thead className="bg-background-light text-text-secondary font-bold">
<tr>
<th className="px-6 py-4">شناسه</th>
<th className="px-6 py-4">کاربر</th>
<th className="px-6 py-4">نوع عملیات</th>
<th className="px-6 py-4">مبلغ</th>
<th className="px-6 py-4">تاریخ</th>
<th className="px-6 py-4">وضعیت</th>
</tr>
</thead>
<tbody className="divide-y divide-border-color">
<tr className="group hover:bg-background-light/50 transition-colors">
<td className="px-6 py-4 font-bold text-text-secondary table-data">#TRX-8932</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-slate-200" ></div>
<span className="font-black text-text-main">رضا کیانی</span>
</div>
</td>
<td className="px-6 py-4 text-text-secondary font-medium">سرمایه‌گذاری جدید</td>
<td className="px-6 py-4 font-black text-text-main table-data">۵۰,۰۰۰,۰۰۰ تومان</td>
<td className="px-6 py-4 text-text-secondary font-bold table-data">۱۴۰۳/۰۶/۱۵</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700">تکمیل شده</span>
</td>
</tr>
<tr className="group hover:bg-background-light/50 transition-colors">
<td className="px-6 py-4 font-bold text-text-secondary table-data">#TRX-8931</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-slate-200" ></div>
<span className="font-black text-text-main">سروش جهانگیریان</span>

</div>
</td>
<td className="px-6 py-4 text-text-secondary font-medium">برداشت وجه</td>
<td className="px-6 py-4 font-black text-text-main table-data">۱۲,۵۰۰,۰۰۰ تومان</td>
<td className="px-6 py-4 text-text-secondary font-bold table-data">۱۴۰۳/۰۶/۱۴</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-yellow-50 text-yellow-700">در انتظار</span>
</td>
</tr>
<tr className="group hover:bg-background-light/50 transition-colors">
<td className="px-6 py-4 font-bold text-text-secondary table-data">#TRX-8930</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-slate-200"></div>
<span className="font-black text-text-main">محمد حسینی</span>
</div>
</td>
<td className="px-6 py-4 text-text-secondary font-medium">سود سهام</td>
<td className="px-6 py-4 font-black text-text-main table-data">۳,۲۰۰,۰۰۰ تومان</td>
<td className="px-6 py-4 text-text-secondary font-bold table-data">۱۴۰۳/۰۶/۱۴</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700">تکمیل شده</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
    )
}