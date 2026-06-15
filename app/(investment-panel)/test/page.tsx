'use client'
import { FormInputField } from "@/components/ui/FormInputField";
import { FormScrollableSelectField } from "@/components/ui/FormScrollableSelectField";
import { SubmitHandler, useForm } from "react-hook-form"

type FormRegister={
    firstName:string,
    lastName:string,
    gender?:"male"|"famel"|"unknow",
    age:string
}

export default function Page(){

const {control,handleSubmit,reset}=useForm<FormRegister>();
const onSubmit:SubmitHandler<FormRegister>=(data)=>{console.log(data);reset()}
return<form onSubmit={handleSubmit(onSubmit)} className="bg-gray-900 grid  p-3 md:grid-cols-2 gap-3">
<FormInputField  control={control} name="firstName" label="نام" />
<FormInputField  control={control} name="lastName" label="نام خانوادگی" />
<FormInputField  control={control} name="age" label="سن" />
<FormScrollableSelectField control={control} name="gender"
 options={[{label:"مذکر",value:"male"},{label:"مونث",value:"femal"},{label:"ناشناس",value:"unknow"}]}
 getOptionLabel={(otp)=>otp.label}
 getOptionValue={(otp)=>otp.value}
 placeholder="جنسیت خود رو مشخص کنید"
 
 />
<button className="bg-green-600 rounded-lg border text-white mt-4 cursor-pointer px-4" type="submit">save</button>
</form>



}