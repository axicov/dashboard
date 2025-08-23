"use client";

import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { KeyRound } from "lucide-react";
import ApiTable from "@/components/table/api-table";
import { useAppKitAccount } from "@reown/appkit/react";
import { useAuthContext } from "@/components/providers/auth-provider";
import { useDialog } from "@/components/providers/dialog-provider";
import { useUI } from "@/components/providers/ui-provider";
import axios from "axios";
import { API_URL } from "@/constants";

import { useSignMessage } from "wagmi";
import { Address, UserRejectedRequestError } from "viem";
import { ApiKeyFetchDataResponse } from "@/interfaces/api";

const ApiKeys = () => {
  const [apiKeyData, setApiKeyData] = useState<ApiKeyFetchDataResponse[]>([]);

  const { address } = useAppKitAccount();
  const { logoutUser } = useAuthContext();
  const { showDialog, hideDialog } = useDialog();
  const { setLoading } = useUI();
  const { signMessageAsync } = useSignMessage();

  const createApiKey = async () => {
    const timestamp = Date.now();
    const message = `Creating API key as dev at Axicov at timestamp: ${timestamp}`;

    try {
      setLoading(true);
      const signature = await signMessageAsync({
        message,
        account: address as Address,
      });

      if (signature) {
        const { data } = await axios.post(`${API_URL}/developers/api-keys`, {
          wallet: address,
          signature,
          message,
          timestamp,
        });

        if (data.success) {
          await fetchApiKeys();
        }
      } else {
        console.log("signature not done");
      }
    } catch (err) {
      console.log(err);
      if (!(err instanceof UserRejectedRequestError)) {
        await logoutUser();
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchApiKeys = async () => {
    try {
      setLoading(true);
      const sig = sessionStorage.getItem("signature");

      if (sig && address) {
        const { data } = await axios.get(`${API_URL}/developers/api-keys`, {
          headers: {
            "X-Auth-Signature": sig,
            "X-User-Role": "developer",
            "X-Wallet-Address": address.toString(),
          },
        });

        console.log(data.data);
        setApiKeyData(data.data);
        hideDialog();
      } else {
        throw Error("Sig or address not found");
      }
    } catch (err) {
      console.log(err);
      await logoutUser();
    } finally {
      setLoading(false);
    }
  };

  const deleteApiKeys = async (id: number) => {
    const timestamp = Date.now();
    const message = `Deleting api key from axicov with id: ${id} at timestamp: ${timestamp}`;

    try {
      setLoading(true);
      const signature = await signMessageAsync({
        message,
        account: address as Address,
      });

      const { data } = await axios.delete(
        `${API_URL}/developers/api-keys/${id}`,
        {
          data: {
            wallet: address,
            signature,
            message,
            timestamp,
          },
        }
      );

      if (data.success) {
        await fetchApiKeys();
      }
    } catch (err) {
      console.log(err);
      if (!(err instanceof UserRejectedRequestError)) {
        await logoutUser();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (address) {
      fetchApiKeys();
    }
  }, [address]);

  return (
    <div className="h-auto w-full bg-background font-poppins text-foreground px-6">
      <div className="flex items-center justify-between py-3">
        <h1 className="text-lg font-poppins font-semibold text-white/90">
          Api Keys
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
            className="flex cursor-pointer items-center text-white border-2 border-red-900 justify-center gap-3 px-4 p-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
            onClick={() => {
              showDialog({
                title: "Create an Api Key",
                description:
                  "You are going to create an api key for which you'll have to sign a message",
                onClick: () => createApiKey(),
              });
            }}
            style={{
              background:
                "linear-gradient(360deg, #BC113B -57.81%, rgba(86, 8, 27, 0) 100%)",
            }}
          >
            <KeyRound className="text-white h-4 aspect-square" />
            <p>Create Api Key</p>
          </Button>
        </div>
      </div>

      <ApiTable data={apiKeyData} deleteApiKey={deleteApiKeys} />
    </div>
  );
};

export default ApiKeys;
