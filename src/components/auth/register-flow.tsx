"use client";

import React from "react";
import { useAuthContext } from "@/components/providers/auth-provider";
import WalletStep from "@/components/auth/screens/wallet-step";
import CompletionScreen from "@/components/auth/screens/completion-screen";

export default function RegisterFlow() {
  const { currentStep } = useAuthContext();

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "wallet":
        return <WalletStep />;
      case "complete":
        return <CompletionScreen />;
      default:
        return <WalletStep />;
    }
  };

  return <>{renderCurrentStep()}</>;
}
