import PanelContentHeader from "@/components/ui/PanelContentHeader"
export default function page(){
     return (
    <div className="flex-1 overflow-y-auto p-4 space-y-8 sm:p-6 sm:space-y-10 lg:p-8 lg:space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-10 lg:mb-12 space-y-4 sm:space-y-0">
        <PanelContentHeader 
          title="سرمایه گذاری در پروژه"
          description="مسیر امن و مطمئن برای رشد سرمایه شما با ضمانت بانکی معتبر"
        />
      </div>
    </div>
  )
}