"use client"; 
import { useForm, SubmitHandler } from "react-hook-form"; 
import { AdminProjectManagementFilterForm } from "@/lib/types/admin/admin-poject-management/AdminProjectManagementFilter";
import ProjectSearchField from "./AdminProjectSearchField";
import ProjectStatusSelect from "./AdminProjectStatusSelect";
import ProjectOwnerSelect from "./AdminProjectOwnerSelect";
import ProjectRegisterDateField from "./AdminProjectRegisterDateField"; 
import FilterActions from "./AdminProjectFilterButtons"; 

    export default function AdminProjectManagementFilter() { 
      const { control, handleSubmit, reset, } = useForm<AdminProjectManagementFilterForm>(
        { defaultValues:
           { search: "", status: "all", owner: "all", registerDate: "", }, }
          ); 
          const onSubmit: SubmitHandler<AdminProjectManagementFilterForm> = ( data, ) => {
             console.log(data); 
            }; 
            return ( 
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"> 
               <form onSubmit={handleSubmit(onSubmit)} 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end" >
                   <ProjectSearchField control={control} /> 
                   <ProjectStatusSelect control={control} /> 
                   <ProjectOwnerSelect control={control} /> 
                   <ProjectRegisterDateField control={control} /> 
                   <FilterActions onReset={() => reset()} />
                 </form>
            </section> 
                  ); 
                }