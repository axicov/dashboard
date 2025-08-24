"use client";

import React, { useEffect, useState, useCallback } from "react";
import ModelTable from "@/components/table/model-table";
import api from "@/utils/api";
import { useAppKitAccount } from "@reown/appkit/react";
import { SingleWorkflowData } from "@/interfaces/client";
import { useUI } from "@/components/providers/ui-provider";
import { useSignMessage } from "wagmi";
import { Account, Address } from "viem";
import { useAuthContext } from "@/components/providers/auth-provider";
import { useDialog } from "@/components/providers/dialog-provider";
import { Button } from "@/components/ui/button";
import { RefreshCw, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

const DevWorkflows = () => {
  const [workflowData, setWorkflowData] = useState<SingleWorkflowData[]>([]);
  const [error, setError] = useState<string | null>(null);

  const { address } = useAppKitAccount();
  const { setLoading, loading } = useUI();
  const { signMessageAsync } = useSignMessage();
  const { hideDialog } = useDialog();
  const { isAuthenticated, token, isLoading: authLoading } = useAuthContext();

  // Reactive data fetching based on auth state
  const fetchWorkflows = useCallback(async () => {
    if (!isAuthenticated || !address || !token || authLoading) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data } = await api.get(`/workflows?creator=${address}`, {
        headers: {
          "X-Auth-Signature": token,
          "X-User-Role": "developer",
          "X-Wallet-Address": address.toString(),
        },
      });

      if (data.success) {
        setWorkflowData(data.data.workflows);
      } else {
        setError(data.message || "Failed to fetch workflows");
      }
    } catch (err: any) {
      console.error("Error fetching workflows:", err);
      setError(err.response?.data?.message || "Network error occurred");
    } finally {
      setLoading(false);
      hideDialog();
    }
  }, [isAuthenticated, address, token, authLoading]);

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

      const { data } = await api.put(`/workflows/${id}/edit`, {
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
      console.log(err);
      // 401 errors are now handled automatically by the API client
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch when auth state is ready
  useEffect(() => {
    fetchWorkflows();
  }, [fetchWorkflows]);

  return (
    <div className="h-auto w-full bg-background font-poppins text-foreground px-6">
      <div className="flex items-center justify-between py-6">
        <div>
          <h1 className="text-lg font-poppins font-semibold text-white/90">
            Deployed Workflows
          </h1>
          {error && (
            <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
              <WifiOff className="w-3 h-3" />
              {error}
            </p>
          )}
        </div>
        <div className="flex items-center space-x-2 text-[#DADADD]">
          <Button
            size="icon"
            disabled={loading || authLoading}
            onClick={fetchWorkflows}
            className={cn(
              "bg-[#202020] text-white border hover:bg-primary/50 cursor-pointer rounded-2xl p-1 px-8 transition-all",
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
