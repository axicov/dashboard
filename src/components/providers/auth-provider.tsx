"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import {
  RegisterContextType,
  RegisterStep,
  CompletionResult,
} from "@/types/register";
import { useAppKitAccount, useDisconnect } from "@reown/appkit/react";
import { useRouter } from "next/navigation";

const RegisterContext = createContext<RegisterContextType | undefined>(
  undefined
);

export const useAuthContext = () => {
  const context = useContext(RegisterContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an RegisterProvider");
  }
  return context;
};

interface RegisterProviderProps {
  children: ReactNode;
}

export const RegisterProvider: React.FC<RegisterProviderProps> = ({
  children,
}) => {
  const [currentStep, setCurrentStep] = useState<RegisterStep>("wallet");
  const [completionResult, setCompletionResult] =
    useState<CompletionResult | null>(null);

  const { address, status } = useAppKitAccount();
  const router = useRouter();

  const goToNextStep = () => {
    switch (currentStep) {
      case "wallet":
        setCurrentStep("complete");
        break;
      default:
        break;
    }
  };

  const goToPreviousStep = () => {
    switch (currentStep) {
      case "complete":
        setCurrentStep("wallet");
        break;
      default:
        break;
    }
  };

  const goToStep = (step: RegisterStep) => {
    setCurrentStep(step);
  };

  // Simplified completion - no email required anymore
  const completeRegister = async () => {
    setCompletionResult({
      status: "success",
      message: "Wallet authentication successful!",
    });
    setCurrentStep("complete");
  };

  const logoutUser = async () => {
    const { disconnect } = await useDisconnect();
    await disconnect();

    sessionStorage.removeItem("message");
    sessionStorage.removeItem("signature");

    router.push("/auth");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Don't redirect if wallet is still connecting/reconnecting
      if (status === "connecting" || status === "reconnecting") {
        return;
      }

      if (
        !sessionStorage.getItem("message") ||
        !sessionStorage.getItem("signature") ||
        !address
      ) {
        router.push("/auth");
      }
    }
  }, [address, status]);

  useEffect(() => {
    if (!address && status !== "connecting" && status !== "reconnecting") {
      sessionStorage.removeItem("message");
      sessionStorage.removeItem("signature");
    }
  }, [address]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (
        sessionStorage.getItem("message") &&
        sessionStorage.getItem("signature") &&
        address &&
        window.location.pathname === "/auth"
      ) {
        router.push("/");
      }
    }
  }, [
    typeof window !== "undefined" ? sessionStorage.getItem("message") : null,
    typeof window !== "undefined" ? sessionStorage.getItem("signature") : null,
  ]);

  const value: RegisterContextType = {
    // State
    currentStep,
    email: "", // Keeping for compatibility but not used
    completionResult,

    // Actions

    setEmail: () => {}, // No-op function for compatibility
    setCompletionResult,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    completeRegister,
    logoutUser,
  };

  return (
    <RegisterContext.Provider value={value}>
      {children}
    </RegisterContext.Provider>
  );
};
