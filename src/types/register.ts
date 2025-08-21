export type RegisterStep = "wallet" | "complete";

export type ValidationState = "none" | "loading" | "valid" | "invalid";

export type CompletionResult = {
  status: "success" | "error";
  message: string;
};

export interface RegisterData {
  walletAddress: string;
  email: string;
}

export interface RegisterState extends RegisterData {
  currentStep: RegisterStep;
  completionResult: CompletionResult | null;
}

export interface RegisterContextType extends RegisterState {
  // Actions
  setWalletAddress: (address: string) => void;
  setEmail: (email: string) => void;
  setCompletionResult: (result: CompletionResult | null) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  goToStep: (step: RegisterStep) => void;
  completeRegister: (email: string) => Promise<void>;
  resetRegister: () => void;
}
