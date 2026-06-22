import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsPagination() {
  return (
    <div className="flex justify-center mt-10">
      <div className="flex items-center gap-2">

        <button className="p-2 border rounded-lg">
          <ChevronRight />
        </button>

        <button className="w-10 h-10 bg-primary text-white rounded-lg">
          1
        </button>

        <button className="w-10 h-10 border rounded-lg">2</button>
        <button className="w-10 h-10 border rounded-lg">3</button>

        <span className="px-2">...</span>

        <button className="w-10 h-10 border rounded-lg">8</button>

        <button className="p-2 border rounded-lg">
          <ChevronLeft />
        </button>

      </div>
    </div>
  );
}