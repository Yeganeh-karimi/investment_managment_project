import AdminAuditLogTable from "@/components/pages/admin/admin-system-activity-report-management/AdminAuditLogTable";
import AdminSystemActivityFilterManagement from "@/components/pages/admin/admin-system-activity-report-management/AdminSystemActivityFilterSection";
import AuditLogDetailsCard from "@/components/pages/admin/admin-system-activity-report-management/AuditLogDetailsCard";
import Container from "@/components/ui/Container";
import { auditLogDetails } from "@/lib/constants/admin/admin-system-activity-report-management/AdminAuditLogDetailsData";
export default function Page(){
    return(
        <Container>
         <AdminSystemActivityFilterManagement />
         <AdminAuditLogTable />
          <AuditLogDetailsCard
          details={auditLogDetails}
      />
        </Container>
    )
}