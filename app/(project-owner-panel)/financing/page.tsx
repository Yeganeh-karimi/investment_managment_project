export default function Page(){
    return(
        <section className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden mb-8">
<div className="flex items-center justify-between p-5 border-b border-gray-100">
<h3 className="font-bold text-text-dark">جزئیات گزارش</h3>
<button className="text-primary text-sm font-bold hover:underline">مشاهده همه</button>
</div>
<div className="overflow-x-auto">
<table className="w-full min-w-[800px] text-right">
<thead>
<tr className="bg-gray-50 text-xs font-medium text-text-muted">
<th className="px-6 py-4 font-bold">نام پروژه</th>
<th className="px-6 py-4 font-bold">تاریخ شروع</th>
<th className="px-6 py-4 font-bold">مبلغ هدف</th>
<th className="px-6 py-4 font-bold">مبلغ جذب‌شده</th>
<th className="px-6 py-4 font-bold">درصد تأمین</th>
<th className="px-6 py-4 font-bold">وضعیت</th>
<th className="px-6 py-4 font-bold"></th>
</tr>
</thead>
<tbody className="divide-y divide-gray-100 text-sm">
<tr className="group hover:bg-primary/5 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="h-8 w-8 rounded-lg bg-gray-100 bg-cover bg-center"></div>
<span className="font-bold text-text-dark">مجتمع تجاری الماس</span>
</div>
</td>
<td className="px-6 py-4 text-text-muted">1402/05/10</td>
<td className="px-6 py-4 text-text-dark">10,000 م ت</td>
<td className="px-6 py-4 text-primary font-bold">7,500 م ت</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<span className="text-xs font-bold text-text-dark">75%</span>
<div className="h-1.5 w-24 rounded-full bg-gray-100 overflow-hidden">
<div className="h-full rounded-full bg-primary"></div>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">فعال</span>
</td>
<td className="px-6 py-4 text-left">
<button className="text-gray-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</td>
</tr>
<tr className="group hover:bg-primary/5 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="h-8 w-8 rounded-lg bg-gray-100 bg-cover bg-center"></div>
<span className="font-bold text-text-dark">برج مسکونی افق</span>
</div>
</td>
<td className="px-6 py-4 text-text-muted">1401/11/02</td>
<td className="px-6 py-4 text-text-dark">5,000 م ت</td>
<td className="px-6 py-4 text-primary font-bold">5,000 م ت</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<span className="text-xs font-bold text-text-dark">100%</span>
<div className="h-1.5 w-24 rounded-full bg-gray-100 overflow-hidden">
<div className="h-full rounded-full bg-purple-600"></div>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center rounded-md bg-purple-50 px-2 py-1 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-700/10">تکمیل شده</span>
</td>
<td className="px-6 py-4 text-left">
<button className="text-gray-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</td>
</tr>
<tr className="group hover:bg-primary/5 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="h-8 w-8 rounded-lg bg-gray-100 bg-cover bg-center"></div>
<span className="font-bold text-text-dark">پروژه راهسازی شمال</span>
</div>
</td>
<td className="px-6 py-4 text-text-muted">1402/09/15</td>
<td className="px-6 py-4 text-text-dark">25,000 م ت</td>
<td className="px-6 py-4 text-primary font-bold">2,500 م ت</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<span className="text-xs font-bold text-text-dark">10%</span>
<div className="h-1.5 w-24 rounded-full bg-gray-100 overflow-hidden">
<div className="h-full rounded-full bg-orange-400" ></div>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700 ring-1 ring-inset ring-orange-700/10">اولیه</span>
</td>
<td className="px-6 py-4 text-left">
<button className="text-gray-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
</section>
    )
}