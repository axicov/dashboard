import React from "react";
import ModelTable from "@/components/table/model-table";

const DevWorkflows = () => {
  return (
    <div className="h-auto w-full bg-background font-poppins text-foreground px-6">
      <div className="flex items-center justify-between py-3">
        <h1 className="text-lg font-poppins font-semibold text-white/90">
          Api Keys
        </h1>
        {/* <div className="flex items-center space-x-2 text-[#DADADD]">
          <div className="flex items-center justify-between bg-[#202021] border min-w-[200px] px-3 py-1 rounded-4xl">
            <div className="flex items-center gap-2 p-1">
              <ArrowUpWideNarrow className="w-4 h-4" />
              <span className="text-xs">Workflow AI</span>
            </div>
            <X className="w-4 h-4" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="bg-[#202020] border rounded-2xl p-1 px-8"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div> */}
      </div>

      <ModelTable />
    </div>
  );
};

export default DevWorkflows;
