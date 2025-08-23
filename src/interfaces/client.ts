import React from "react";

export interface DialogData {
  title: string;
  description: string;
  onClick: (formData?: any) => void | Promise<void>;
  content?: React.ReactNode;
}

export interface SingleWorkflowData {
  name: string;
  description: string;
  costPerExecution: number;
  runs: number;
  ready: boolean;
  id: number;
  deployments: number;
}
