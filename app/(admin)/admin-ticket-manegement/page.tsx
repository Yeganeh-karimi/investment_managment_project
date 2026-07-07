
export default function Page(){
    return(
<section>
<div className="flex items-center justify-between mb-4 px-2">
<h2 className="text-xl font-bold flex items-center gap-2 text-text-main">
<span className="material-symbols-outlined text-primary">toggle_on</span>
                            مدیریت قابلیت‌ها
                        </h2>
</div>
<div className="bg-white rounded-xl shadow-sm border border-border-soft divide-y divide-border-soft">
<div className="p-6 flex items-center justify-between">
<div className="flex items-start gap-4">
<div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined">bolt</span>
</div>
<div>
<h3 className="text-sm font-bold text-text-main">واریز آنی</h3>
<p className="text-xs text-text-muted mt-1">تایید خودکار تراکنش‌های بانکی بلافاصله پس از پرداخت</p>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input  className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full rtl:peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="p-6 flex items-center justify-between">
<div className="flex items-start gap-4">
<div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined">add_circle</span>
</div>
<div>
<h3 className="text-sm font-bold text-text-main">ثبت پروژه جدید</h3>
<p className="text-xs text-text-muted mt-1">امکان تعریف و بارگذاری پروژه‌های سرمایه‌گذاری توسط اپراتورها</p>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input  className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full rtl:peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="p-6 flex items-center justify-between">
<div className="flex items-start gap-4">
<div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined">sms</span>
</div>
<div>
<h3 className="text-sm font-bold text-text-main">احراز هویت پیامکی (۲FA)</h3>
<p className="text-xs text-text-muted mt-1">اجباری کردن کد تایید پیامکی برای ورود به پنل و برداشت وجه</p>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full rtl:peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="p-6 flex items-center justify-between">
<div className="flex items-start gap-4">
<div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined">support_agent</span>
</div>
<div>
<h3 className="text-sm font-bold text-text-main">چت آنلاین پشتیبانی</h3>
<p className="text-xs text-text-muted mt-1">نمایش ویجت گفتگو با پشتیبانی در پلتفرم کاربر</p>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input  className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full rtl:peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
</div>
</section>
    )
}