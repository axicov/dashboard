import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { sampleData } from "@/constants";
import ChartData from "../chartArea";
import { Cloud, FlameIcon, Trash2 } from "lucide-react";
import { RowData } from "../dynamic-row";
import { Button } from "../ui/button";

function ModelTable() {
  const getStatusColor = (status: RowData["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-800/30 text-teal-400";
      default:
        return "bg-yellow-600/30 text-amber-400";
    }
  };

  return (
    <div className="mb-4 border rounded-2xl overflow-hidden backdrop-blur-3xl relative bg-table/70">
      <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] -z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" />
      <Table>
        <TableHeader>
          <TableRow className="bg-table-head">
            <TableHead>
              <div className="px-2">Model Info</div>
            </TableHead>
            <TableHead className="text-right"></TableHead>
            <TableHead>Runtime</TableHead>
            <TableHead>Executions</TableHead>
            <TableHead>Counts</TableHead>
            <TableHead>Memory</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">
              <p className="px-4">Action</p>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sampleData.map((data) => (
            <TableRow key={data.id}>
              <TableCell className="font-medium">
                <div className="p-2 flex flex-col">
                  <p className="text-lg font-semibold text-white">
                    {data.name}
                  </p>
                  <p className="text-sm text-white/60 font-light">
                    {data.description}
                  </p>
                  <p className="text-xs text-white/50 font-light">
                    {data.timeAgo}
                  </p>
                </div>
              </TableCell>
              <TableCell className="text-right w-full flex justify-end">
                <ChartData data={data.chartnumber} />
              </TableCell>
              <TableCell>{data.runtime}</TableCell>
              <TableCell>{data.executions}</TableCell>
              <TableCell>{data.counts}</TableCell>
              <TableCell>{data.memory}</TableCell>
              <TableCell>
                <div className="w-full">
                  <div
                    className={`text-sm inline-flex rounded-lg justify-center items-center gap-1 p-1 px-2 font-medium capitalize ${getStatusColor(
                      data.status
                    )}`}
                  >
                    {data.status === "active" ? (
                      <Cloud className="h-4 w-4" />
                    ) : (
                      <FlameIcon className="h-4 w-4" />
                    )}
                    <p className="text-md">
                      {data.status !== "active" ? "Issue" : "Active"}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="px-4">
                  <Button
                    variant={"ghost"}
                    className=" hover:bg-red-500/20 rounded-md transition-colors group"
                  >
                    <Trash2
                      size={16}
                      className="text-gray-400 group-hover:text-red-400"
                    />
                  </Button>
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
