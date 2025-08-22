"use client";

import React, { useEffect, useState } from "react";
import ModelTable from "@/components/table/model-table";
import axios from "axios";
import { API_URL } from "@/constants";
import { useAppKitAccount } from "@reown/appkit/react";
import { SingleWorkflowData } from "@/interfaces/client";

const DevWorkflows = () => {
  const [workflowData, setWorkflowData] = useState<SingleWorkflowData[]>([]);

  const { address } = useAppKitAccount();

  const fetchWorkflows = async () => {
    try {
      const signature = await sessionStorage.getItem("signature");

      if (signature && address) {
        const { data } = await axios.get(
          `${API_URL}/workflows?creator=${address}`,
          {
            headers: {
              "X-Auth-Signature": signature,
              "X-User-Role": "developer",
              "X-Wallet-Address": address.toString(),
            },
          }
        );

        if (data.success) {
          setWorkflowData(data.data.workflows);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  return (
    <div className="h-auto  w-full bg-background font-poppins text-foreground px-6">
      <div className="flex items-center justify-between py-3">
        <h1 className="text-lg font-poppins font-semibold text-white/90">
          Deployed Workflows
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

      <ModelTable workflowData={workflowData} />
    </div>
  );
};

export default DevWorkflows;
