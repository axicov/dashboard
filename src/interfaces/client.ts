export interface DialogData {
  title: string;
  description: string;
  loading: boolean;
  onClick: () => void | Promise<void>;
}

export interface SingleWorkflowData {
  name: string;
  description: string;
  costPerExecution: number;
  runs: number;
  ready: boolean;
  id: number;
}
