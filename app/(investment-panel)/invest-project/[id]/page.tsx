import InvestmentProjectHeder from "@/components/pages/investment-panel/investment-projects/InvestmentProjectHeader"
 import InvestmentProjectCard from "@/components/pages/investment-panel/investment-projects/InvestmentProjectCard"
 import { InvestmentProjectAmount } from "@/components/pages/investment-panel/investment-projects/InvestmentProjectAmount"
 import { ProfitCalculationCard } from "@/components/pages/investment-panel/investment-projects/ProfitCalculation"
 export default function page(){
     return (
      <div>
       <InvestmentProjectHeder />
       <InvestmentProjectCard />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
             <div className="lg:col-span-2">
               <InvestmentProjectAmount />
             </div>
             <div className="lg:col-span-1">
               <ProfitCalculationCard />
             </div>
           </div>
      </div>
    
  )
}