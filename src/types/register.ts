export type RegisterStep = "wallet" | "complete";

export type ValidationState = "none" | "loading" | "valid" | "invalid";

export type CompletionResult = {
  status: "success" | "error";
  message: string;
};

export interface RegisterData {
  email: string;
}

export interface RegisterState extends RegisterData {
  currentStep: RegisterStep;
  completionResult: CompletionResult | null;
}

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthenticating: boolean;
  token: string | null;
  user: {
    address: string;
    signature: string;
  } | null;
}

export interface AuthContextType extends RegisterState {
  // Enhanced auth states
  isAuthenticated: boolean;
  isAuthenticating: boolean;
  isLoading: boolean;
  token: string | null;
  user: AuthState['user'];
  
  // Existing methods
  setEmail: (email: string) => void;
  setCompletionResult: (result: CompletionResult | null) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  goToStep: (step: RegisterStep) => void;
  completeRegister: (email: string) => Promise<void>;
  logoutUser: () => Promise<void>;
  
  // New methods
  refreshAuth: () => void;
  updateAuthState: (newState: Partial<AuthState>) => void;
}

// Keep old interface for backward compatibility
export interface RegisterContextType extends AuthContextType {}
