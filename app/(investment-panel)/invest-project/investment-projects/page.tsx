import InvestmentProjectHeder from "@/components/pages/investment-panel/investment-projects/InvestmentProjectHeader"
 import InvestmentProjectCard from "@/components/pages/investment-panel/investment-projects/InvestmentProjectCard"
 import InvestmentProjectAmount from "@/components/pages/investment-panel/investment-projects/InvestmentProjectAmount"
 export default function page(){
     return (
      <div>
       <InvestmentProjectHeder />
       <InvestmentProjectCard />
       <InvestmentProjectAmount />
      </div>
    
  )
}