import Container from "@/components/ui/Container";
import AdminProjectManagementFilter from "@/components/pages/admin/admin-project-management/AdminProjectFilterSection";
import AdminProjectTable from "@/components/pages/admin/admin-project-management/AdminProjectTable";
import AdminProjectManagementHeader from "@/components/pages/admin/admin-project-management/AdminProjectManagementHeader";



export default  function Page(){

  return (
    <Container>
      <AdminProjectManagementHeader />
      <AdminProjectManagementFilter />
      <AdminProjectTable
     
      />
    </Container>
  );
}


