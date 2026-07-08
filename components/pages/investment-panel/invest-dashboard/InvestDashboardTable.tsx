import { ReusableTable } from "@/components/ui/ReusableTable";
import { INVEST_DASHBOARD_TRANSACTIONS } from "@/lib/constants/invetment-panel/invest-dashboard/InvestDashboardTransactionTable";
import { INVEST_DASHBOARD_TRANSACTION_COLUMNS } from "./InvestDashboardTableColumn";

export default function InvestDashboardTable(){
    return(
    <ReusableTable
    title="تراکنش‌های اخیر"
    columns={INVEST_DASHBOARD_TRANSACTION_COLUMNS}
    data={INVEST_DASHBOARD_TRANSACTIONS}
    enablePagination
/>
    )
}