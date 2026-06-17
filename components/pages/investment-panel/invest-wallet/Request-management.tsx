import { Mail, Plus } from "lucide-react";
import { Button } from "../../../ui/button";

export default function RequestManagement() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-md p-1 overflow-hidden relative">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 relative z-10">
        <div className="flex items-start gap-5">
        
          <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-200 text-primary">
            <Mail />
          </div>
          
          <div className="flex flex-col gap-1 text-gray-900">
            <h3 className="text-lg font-bold">مدیریت برداشت</h3>
            <p className="text-sm leading-relaxed">
              سقف برداشت روزانه شما ۵۰,۰۰۰,۰۰۰ تومان است. پردازش درخواست‌ها در روزهای کاری انجام می‌شود.
            </p>
          </div>
        </div>

       <Button className="flex items-center gap-2 sm:w-auto text-gray-50" size={"lg"}>
          <Plus className="h-4 w-4" /> 
          درخواست برداشت وجه
        </Button>
      </div>
    </div>
  );
}