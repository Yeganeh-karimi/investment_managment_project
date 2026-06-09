"use client"
import { ReusableTable } from "@/components/ui/ReusableTable"
import { INVEST_PROJECT_PAGE_TABLES } from "@/lib/constants/InvestProjectPageTable"
import { INVEST_PROJECT_COLUMNS } from "@/components/pages/investProjectTable"
import PanelContentHeader from "@/components/ui/PanelContentHeader"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { INVEST_CARD } from '@/lib/constants/card';
import Card from "@/components/ui/Card"


export default function InvestProjectsPage() {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-8 sm:p-6 sm:space-y-10 lg:p-8 lg:space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-10 lg:mb-12 space-y-4 sm:space-y-0">
        <PanelContentHeader 
          title="پروژه‌های سرمایه‌گذاری"
          description="لیست پروژه‌های سرمایه‌گذاری شده با نمای کلی عملکرد"
        />
        <Button variant="default" size={"lg"} className="flex items-center text-gray-50 gap-2 sm:w-auto">
          <Plus className="h-4 w-4" /> 
          افزودن پروژه جدید 
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {INVEST_CARD.map((card) => (
          <Card  
            key={card.id}
            data={card}
            mapping={{
              title: 'title',   
              value: 'value',    
              icon: 'icon',      
              unit: 'unit',      
              growth: 'growth',  
              label: 'label',   
              color: 'color',   
            }}
          />
        ))}
      </div>
      
      <ReusableTable
        data={INVEST_PROJECT_PAGE_TABLES}
        columns={INVEST_PROJECT_COLUMNS}
        title="لیست پروژه‌های سرمایه‌گذاری"
        onRowClick={(project) => console.log("clicked", project)}
        enableFilter={true}
        enableSort={true}
        enablePagination={true}
        itemsPerPage={4}
      />
    </div>
  )
}