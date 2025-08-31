import React from "react";

export interface DialogData {
  title: string;
  description: string;
  onClick: (formData?: any) => void | Promise<void>;
  content?: React.ReactNode;
}

export interface SingleWorkflowData {
  id: number;
  name: string;
  description: string;
  costPerExecution: number;
  createdAt: string;
  creator: string;
  deployments: number;
  environmentVars: string;
  params: string;
  port: number;
  r2Id: string;
  readme: string;
  ready: boolean;
  runs: number;
  snapshotId: string;
  stars: number;
  tags: string;
  updatedAt: string;
}
