import React from "react";
import { FlameIcon, Trash2 } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import ChartData from "./chartArea";

export interface RowData {
  id: string;
  name: string;
  description: string;
  timeAgo: number;
  chartnumber: number[];
  runtime: string;
  executions: number;
  executionLimit: number;
  executionChange: number;
  executionProper: number;
  executionFailed: number;
  counts: number;
  countsChange: number;
  memory: string;
  status: "active" | "issue" | "error" | "failed" | "inactive" | "pending";
}

interface DynamicRowProps {
  data: RowData;
  onDelete: (id: string) => void;
}

export function DynamicRow({ data, onDelete }: DynamicRowProps) {
  const getStatusColor = (status: RowData["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-700 text-green-200";
      case "inactive":
        return "bg-gray-700 text-gray-200";
      case "pending":
        return "bg-yellow-700 text-yellow-200";
      case "failed":
        return "bg-red-700 text-red-200";
      default:
        return "bg-gray-700 text-gray-200";
    }
  };

  return (
    <div className="grid backdrop-blur-3xl grid-cols-9 gap-4 p-4 border-b">
      {/* First column - Name, Description, Time (spans 2 rows conceptually) */}
      <div className="col-span-2 flex flex-col gap-1">
        <div className="font-semibold text-white">{data.name}</div>
        <div className="text-sm text-gray-400">{data.description}</div>
        <div className="text-xs text-gray-500">{data.timeAgo}s</div>
      </div>

      {/* Second column - Chart */}
      <div className="flex items-start justify-start px-2">
        {/* <ChartAreaGradient data={data.chartnumber} /> */}
        <ChartData data={data.chartnumber} />
      </div>

      <div className="">
        <div className="text-sm text-white">{data.runtime}</div>
      </div>

      {/* Third column - Execution details */}
      <div className="flex flex-col gap-1">
        <div className="text-sm text-white">{data.executions}</div>
        {/* <div className="text-xs text-gray-400">Limit: {data.executionLimit}</div>
        <div className="text-xs text-gray-400">Change: {data.executionChange}</div> */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-green-400">{data.executionProper}</span>
          /<span className="text-xs text-red-400">{data.executionFailed}</span>
        </div>
      </div>

      {/* Fourth column - Counts */}
      <div className="flex flex-col justify-start gap-1">
        <div className="text-sm text-white">{data.counts}</div>
        <div className="text-xs text-green-400">+{data.countsChange}</div>
      </div>

      {/* Fifth column - Memory */}
      <div className="flex flex-col justify-start">
        <div className="text-sm text-white">{data.memory}</div>
      </div>

      {/* Sixth column - Status */}
      <div className="flex flex-col justify-start">
        <span
          className={`text-sm flex rounded-lg gap-2 items-center p-2 font-medium capitalize ${getStatusColor(
            data.status
          )}`}
        >
          <FlameIcon />
          {data.status}
        </span>
      </div>

      {/* Last column - Delete button */}
      <div className="flex items-start justify-start h-full">
        <button className="p-2 hover:bg-red-500/20 rounded-md transition-colors group">
          <Trash2
            size={16}
            className="text-gray-400 group-hover:text-red-400"
          />
        </button>
      </div>
    </div>
  );
}

interface DynamicRowListProps {
  rows: RowData[];
  onDeleteRow: (id: string) => void;
}

export function DynamicRowList({ rows, onDeleteRow }: DynamicRowListProps) {
  return (
    <div className="border backdrop-blur-3xl rounded-lg overflow-hidden">
      {/* Header */}
      <div className="grid h-10 grid-cols-9 py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
        <span className="text-xs font-medium flex items-center px-4 col-span-3">
          Model info
        </span>
        <span className="text-xs font-medium flex items-center px-4">
          Runtime(24h)
        </span>
        <span className="text-xs font-medium flex items-center px-4">
          Execution
        </span>
        <span className="text-xs font-medium flex items-center px-4">
          Counts
        </span>
        <span className="text-xs font-medium flex items-center px-4">
          Memory
        </span>
        <span className="text-xs font-medium flex items-center px-4">
          Status
        </span>
        <span className="text-xs font-medium flex items-center px-4">
          Action
        </span>
      </div>

      {/* Scrollable content */}
      <ScrollArea className="h-[calc(100vh-20rem)]">
        {rows.length > 0 ? (
          rows.map((row) => (
            <DynamicRow key={row.id} data={row} onDelete={onDeleteRow} />
          ))
        ) : (
          <div className="p-8 text-center">
            Create an API Key to start monitoring
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
