import { Eye } from "lucide-react";

export default function TicketTableActions() {
  return (
    <button
      className="text-primary hover:text-primary-dark hover:bg-primary/5 p-2 rounded-lg transition-colors"
      title="مشاهده جزئیات"
    >
      <Eye size={20} />
    </button>
  );
}
