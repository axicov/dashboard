"use client";

import { useAuthContext } from "@/components/providers/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { useAppKitAccount } from "@reown/appkit/react";

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export const AuthGuard = ({ children, fallback }: AuthGuardProps) => {
  const { isAuthenticated, isLoading } = useAuthContext();
  const router = useRouter();
  const { status } = useAppKitAccount();

  useEffect(() => {
    console.log(status === "connected" && !isAuthenticated);
  }, [status, isAuthenticated]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated && status !== "connecting") {
      router.push("/auth");
    }

    if (status === "connected" && !isAuthenticated) {
      router.push("/auth");
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      fallback || (
        <div className="flex-1 mt-10 flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">
              Checking authentication...
            </p>
          </div>
        </div>
      )
    );
  }

  // Don't render anything if not authenticated (redirect will happen)
  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

// Loading component for smooth transitions
export const AuthLoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-4 border-primary/20"></div>
        <div className="absolute top-0 h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
      </div>
      <div className="text-center">
        <p className="text-lg font-medium text-foreground">Loading...</p>
        <p className="text-sm text-muted-foreground">
          Preparing your dashboard
        </p>
      </div>
    </div>
  </div>
);
