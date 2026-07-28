"use client";


import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

import { Skeleton } from "@/components/ui/skeleton";
import { useSkeleton } from "@/lib/hooks/useSkeleton";



type TableSkeletonProps = {
  rows?: number;
  columns?: number;
};



export default function TableSkeleton({
  rows = 5,
  columns = 5,
}: TableSkeletonProps) {


  const rowsArray = useSkeleton(rows);
  const columnsArray = useSkeleton(columns);



  return (

    <div
      className="
        overflow-hidden
        rounded-xl
        border
        border-gray-100
        bg-white
        shadow-sm
      "
    >


      <Table>


        <TableBody>


          {rowsArray.map((_, rowIndex) => (

            <TableRow key={rowIndex}>


              {columnsArray.map((_, columnIndex) => (

                <TableCell key={columnIndex}>

                  <Skeleton
                    className="
                      h-5
                      w-full
                    "
                  />

                </TableCell>

              ))}


            </TableRow>

          ))}


        </TableBody>


      </Table>


    </div>

  );
}