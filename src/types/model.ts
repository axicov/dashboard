export interface ModelType {
  id: number;
  creator: string;
  name: string;
  description: string;
  readme: string;
  environmentVars?: Record<string, any>;
  params: string;
  port: number;
  tags: string | string[];
  runs: number;
  snapshotId: string;
  r2Id: string;
  ready: boolean;
  costPerExecution: number;
}

export interface Params {
  [key: string]: {
    description: string;
    required: boolean;
  };
}
