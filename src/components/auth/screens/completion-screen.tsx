"use client";

import React, { useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { useAuthContext } from "@/components/providers/auth-provider";
import { useRouter } from "next/navigation";

export default function CompletionScreen() {
  const { completionResult, goToStep } = useAuthContext();
  const router = useRouter();

  // Redirect to home page on successful completion
  useEffect(() => {
    if (completionResult?.status === "success") {
      const timer = setTimeout(() => {
        router.push("/");
      }, 2000); // Wait 2 seconds to show success message

      return () => clearTimeout(timer);
    }
  }, [completionResult, router]);

  if (!completionResult) {
    return null;
  }

  return (
    <div className="text-center space-y-4">
      {completionResult.status === "success" ? (
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
      ) : (
        <XCircle className="w-12 h-12 text-red-500 mx-auto" />
      )}
      <p
        className={`text-lg font-poppins ${
          completionResult.status === "success"
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {completionResult.message}
      </p>
      {completionResult.status === "error" && (
        <button
          onClick={() => goToStep("wallet")}
          className="mt-4 px-6 py-2 bg-black hover:bg-black/50 text-white rounded-2xl border border-gray-500"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
