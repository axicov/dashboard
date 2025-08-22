import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Cloud, FlameIcon, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { SingleWorkflowData } from "@/interfaces/client";

function ModelTable({ workflowData }: { workflowData: SingleWorkflowData[] }) {
  const getStatusColor = (status: boolean) => {
    switch (status) {
      case true:
        return "bg-green-800/30 text-teal-400";
      default:
        return "bg-yellow-600/30 text-amber-400";
    }
  };

  console.log(workflowData);

  return (
    <div className="mb-4 border rounded-2xl overflow-hidden backdrop-blur-3xl relative bg-table/70">
      {/* <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] -z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" /> */}
      <Table onClick={() => console.log(workflowData)}>
        <TableHeader>
          <TableRow className="bg-table-head">
            <TableHead className="w-[30vw]">
              <div className="px-2">Model Info</div>
            </TableHead>

            <TableHead className="text-center">Cost</TableHead>
            <TableHead className="text-center">Executions</TableHead>

            <TableHead className="text-right">
              <p className="mr-4">Status</p>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {workflowData.map((data) => (
            <TableRow key={data.id}>
              <TableCell className="font-medium w-80">
                <div className="p-2 flex flex-col max-w-full">
                  <p className="text-lg font-semibold text-white">
                    {data.name}
                  </p>
                  <p className="text-sm text-white/60 font-light break-words whitespace-normal mr-16">
                    {data.description}
                  </p>
                </div>
              </TableCell>
              <TableCell className="text-center">
                {data.costPerExecution}
              </TableCell>
              <TableCell className="text-center">{data.runs}</TableCell>
              <TableCell>
                <div className="w-full flex justify-end">
                  <div
                    className={`text-sm inline-flex mr-4 rounded-lg justify-center items-center gap-1 p-1 px-2 font-medium capitalize ${getStatusColor(
                      data.ready
                    )}`}
                  >
                    {data.ready ? (
                      <Cloud className="h-4 w-4" />
                    ) : (
                      <FlameIcon className="h-4 w-4" />
                    )}
                    <p className="text-md">
                      {!data.ready ? "In Review" : "Active"}
                    </p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default ModelTable;
