"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
} from "react";
import {
  AuthContextType,
  RegisterStep,
  CompletionResult,
  AuthState,
} from "@/types/register";
import { useAppKitAccount, useDisconnect } from "@reown/appkit/react";
import { useRouter } from "next/navigation";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState<RegisterStep>("wallet");
  const [completionResult, setCompletionResult] =
    useState<CompletionResult | null>(null);
  
  // Centralized auth state
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    isAuthenticating: false,
    token: null,
    user: null,
  });

  const { address, status } = useAppKitAccount();
  const { disconnect } = useDisconnect();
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

  // Centralized auth state updater
  const updateAuthState = useCallback((newState: Partial<AuthState>) => {
    setAuthState(prev => ({ ...prev, ...newState }));
  }, []);

  // Single source of truth for auth checking
  const checkAuthStatus = useCallback(() => {
    const signature = sessionStorage.getItem("signature");
    const message = sessionStorage.getItem("message");
    
    const isValid = !!(signature && message && address);
    
    updateAuthState({
      isAuthenticated: isValid,
      isLoading: false,
      token: signature,
      user: isValid ? { address, signature } : null,
    });

    // Handle redirects based on auth state
    if (typeof window !== "undefined") {
      if (isValid && window.location.pathname === "/auth") {
        router.push("/");
      } else if (!isValid && window.location.pathname !== "/auth" && status === "disconnected") {
        router.push("/auth");
      }
    }
  }, [address, status, router, updateAuthState]);

  // Enhanced logout with event dispatch
  const logoutUser = useCallback(async () => {
    try {
      updateAuthState({ isAuthenticating: true });
      
      await disconnect();
      sessionStorage.removeItem("message");
      sessionStorage.removeItem("signature");
      
      // Dispatch logout event for cross-component communication
      window.dispatchEvent(new CustomEvent('auth:logout'));
      
    } catch (error) {
      console.error("Logout error:", error);
      // Force cleanup even if disconnect fails
      sessionStorage.removeItem("message");
      sessionStorage.removeItem("signature");
      window.location.href = "/auth";
    } finally {
      updateAuthState({ isAuthenticating: false });
    }
  }, [disconnect, updateAuthState]);

  // Check auth on mount and when dependencies change
  useEffect(() => {
    if (status !== undefined) {
      checkAuthStatus();
    }
  }, [checkAuthStatus, status]);

  // Event-driven auth communication
  useEffect(() => {
    const handleAuthRefresh = () => checkAuthStatus();
    const handleAuthLogout = () => {
      updateAuthState({ 
        isAuthenticated: false, 
        isLoading: false, 
        isAuthenticating: false,
        token: null, 
        user: null 
      });
      router.push("/auth");
    };

    // Listen for custom auth events
    window.addEventListener('auth:refresh', handleAuthRefresh);
    window.addEventListener('auth:logout', handleAuthLogout);
    
    // Listen for storage changes (works across tabs)
    window.addEventListener('storage', handleAuthRefresh);

    return () => {
      window.removeEventListener('auth:refresh', handleAuthRefresh);
      window.removeEventListener('auth:logout', handleAuthLogout);
      window.removeEventListener('storage', handleAuthRefresh);
    };
  }, [checkAuthStatus, updateAuthState, router]);

  // Only clean up auth data on explicit disconnect (not on page reload) - FIXED VERSION
  useEffect(() => {
    if (!address && status === "disconnected") {
      // Only clear if the user was previously authenticated
      // This prevents clearing on page reload when wallet is still connecting
      const wasAuthenticated = sessionStorage.getItem("signature");
      if (wasAuthenticated && authState.isAuthenticated) {
        sessionStorage.removeItem("message");
        sessionStorage.removeItem("signature");
        updateAuthState({ 
          isAuthenticated: false, 
          token: null, 
          user: null,
          isLoading: false 
        });
      }
    }
  }, [address, status, updateAuthState, authState.isAuthenticated]);

  const value: AuthContextType = {
    // Legacy state for compatibility
    currentStep,
    email: "", // Keeping for compatibility but not used
    completionResult,
    
    // Enhanced auth state
    isAuthenticated: authState.isAuthenticated,
    isAuthenticating: authState.isAuthenticating,
    isLoading: authState.isLoading,
    token: authState.token,
    user: authState.user,

    // Actions
    setEmail: () => {}, // No-op function for compatibility
    setCompletionResult,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    completeRegister,
    logoutUser,
    refreshAuth: checkAuthStatus,
    updateAuthState,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
