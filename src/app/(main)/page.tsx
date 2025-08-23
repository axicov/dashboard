"use client";

import React, { useEffect, useState } from "react";
import ModelTable from "@/components/table/model-table";
import axios from "axios";
import { API_URL } from "@/constants";
import { useAppKitAccount } from "@reown/appkit/react";
import { SingleWorkflowData } from "@/interfaces/client";
import { useUI } from "@/components/providers/ui-provider";
import { useSignMessage } from "wagmi";
import { Account, Address } from "viem";
import { useAuthContext } from "@/components/providers/auth-provider";
import { useDialog } from "@/components/providers/dialog-provider";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const DevWorkflows = () => {
  const [workflowData, setWorkflowData] = useState<SingleWorkflowData[]>([]);

  const { address } = useAppKitAccount();
  const { setLoading, loading } = useUI();
  const { signMessageAsync } = useSignMessage();
  const { logoutUser } = useAuthContext();
  const { hideDialog } = useDialog();

  const fetchWorkflows = async () => {
    try {
      setLoading(true);
      const signature = sessionStorage.getItem("signature");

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
    } catch (err: any) {
      console.log(err);
      if (err.response?.status === 401) {
        console.log("Unauthorized access");
        await logoutUser();
      }
    } finally {
      setLoading(false);
      hideDialog();
    }
  };

  const editWorkflow = async (
    id: string,
    name: string,
    description: string
  ) => {
    const timestamp = Date.now();
    const message = `Editing workflow with id : ${id} at timestamp ${timestamp}`;

    try {
      setLoading(true);

      const signature = await signMessageAsync({
        message,
        account: address as Address,
      });

      const { data } = await axios.put(`${API_URL}/workflows/${id}/edit`, {
        name,
        description,
        wallet: address,
        message,
        signature,
      });

      if (data.success) {
        await fetchWorkflows();
      }
    } catch (err: any) {
      if (err.response?.status === 401) {
        console.log("Unauthorized access - redirecting to login");
        logoutUser();
      } else {
        console.log(err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  return (
    <div className="h-auto  w-full bg-background font-poppins text-foreground px-6">
      <div className="flex items-center justify-between py-6">
        <h1 className="text-lg font-poppins font-semibold text-white/90">
          Deployed Workflows
        </h1>
        <div className="flex items-center space-x-2 text-[#DADADD]">
          {/* <div className="flex items-center justify-between bg-[#202021] border min-w-[200px] px-3 py-1 rounded-4xl">
            <div className="flex items-center gap-2 p-1">
              <ArrowUpWideNarrow className="w-4 h-4" />
              <span className="text-xs">Workflow AI</span>
            </div>
            <X className="w-4 h-4" />
          </div> */}
          <Button
            size="icon"
            disabled={loading}
            onClick={fetchWorkflows}
            className={cn(
              "bg-[#202020] text-white border hover:bg-primary/50 cursor-pointer rounded-2xl p-1 px-8",
              loading && "bg-primary/50"
            )}
          >
            <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
          </Button>
        </div>
      </div>

      <ModelTable editWorkflow={editWorkflow} workflowData={workflowData} />
    </div>
  );
};

export default DevWorkflows;
