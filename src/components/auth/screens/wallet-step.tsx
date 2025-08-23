"use client";

import React, { useEffect, useState } from "react";

import { Loader, Loader2, Wallet, Wallet2 } from "lucide-react";
import { useAuthContext } from "@/components/providers/auth-provider";
import { useSignMessage } from "wagmi";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import CtaButton from "@/components/common/cta-btn";
import { Address } from "viem";
import { useRouter } from "next/navigation";
import api from "@/utils/api";

export default function WalletStep() {
  const { setCompletionResult } = useAuthContext();
  const { open } = useAppKit();
  const { isConnected, address, status } = useAppKitAccount();
  const { signMessageAsync } = useSignMessage();

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (
        sessionStorage.getItem("message") &&
        sessionStorage.getItem("signature") &&
        address
      ) {
        router.push("/");
      }
    }
  }, [address]);

  const handleLoginSign = async () => {
    try {
      setLoading(true);
      const timestamp = Date.now();
      const message = `Logging in to Axicov as dev at timestamp: ${timestamp}`;
      const sig = await signMessageAsync({
        message,
        account: address as Address,
      });

      console.log(sig);

      const { data } = await api.post(`/developers`, {
        wallet: address,
        signature: sig,
        message,
        timestamp: timestamp,
        login: true,
      });

      console.log(data);

      if (data.success) {
        sessionStorage.setItem("message", message);
        sessionStorage.setItem("signature", sig);
        
        // Dispatch auth refresh event for immediate UI updates
        window.dispatchEvent(new CustomEvent('auth:refresh'));
        
        setCompletionResult({
          message: "You have logged in successfully",
          status: "success",
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full justify-between h-full">
      <div className="space-y-6 w-full">
        {!isConnected && (
          <CtaButton onClick={() => open()}>Connect Wallet</CtaButton>
        )}
        {isConnected && (
          <div className="w-full flex flex-col space-y-8 items-center justify-center">
            <appkit-button />
            <CtaButton disabled={loading} onClick={handleLoginSign}>
              {!loading ? (
                "Sign Message"
              ) : (
                <Loader className="animate-spin h-8 w-8" />
              )}
            </CtaButton>
          </div>
        )}
      </div>
    </div>
  );
}
