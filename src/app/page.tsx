import { DynamicRowList } from "@/components/dynamic-row";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  ArrowUpWideNarrow,
  KeyRound,
  SlidersHorizontal,
  X,
} from "lucide-react";
import React from "react";
import { sampleData } from "@/constants/index";

interface row {
  id: string;
  name: string;
  description: string;
  timeAgo: string;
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
  status: "active" | "issue" | "error";
}

const UserDashboard = () => {
  return (
    <div className="h-screen w-full bg-background font-poppins text-foreground">
      <Header />
      <div className="flex items-center justify-between px-5 py-3">
        <h1 className="text-sm font-semibold text-white/90">
          Deployed AI Models
        </h1>
        <div className="flex items-center space-x-2 text-[#DADADD]">
          <div className="flex items-center justify-between bg-[#202021] border min-w-[200px] px-3 py-1 h-6 rounded-4xl">
            <div className="flex items-center gap-2">
              <ArrowUpWideNarrow className="w-4 h-4" />
              <span className="text-xs">Workflow AI</span>
            </div>
            <X className="w-4 h-4" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="bg-[#202020] border rounded-2xl h-6 w-12"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
          <Button
            className="text-white aspect-[73/16] flex gap-2"
            style={{
              backgroundImage: "url('/apiButtom.svg')",
              backgroundColor: "transparent",
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          >
            <KeyRound className="w-3 h-3" />
            <span className="font-inter text-xs font-medium">
              Create API Key
            </span>
          </Button>
        </div>
      </div>
      <div className="mx-4 mb-4 border rounded-2xl overflow-hidden bg-transparent max-h-[calc(100vh-5rem)] backdrop-blur-xs relative">
        <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] -z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" />
        <DynamicRowList
          rows={sampleData}
          onDeleteRow={(id) => console.log("Delete:", id)}
        />
      </div>
    </div>
  );
};

export default UserDashboard;
