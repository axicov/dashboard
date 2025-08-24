export interface ModelType {
  id: number;
  creator: string;
  name: string;
  description: string;
  readme: string;
  environmentVars: Record<string, any>;
  params: Record<string, any>;
  port: number;
  tags: string;
  runs: number;
  snapshotId: string;
  r2Id: string;
  ready: boolean;
  costPerExecution: number;
}