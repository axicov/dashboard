export interface ModelType {
  id: number;
  creator: string;
  name: string;
  description: string;
  readme: string;
  environmentVars?: string[];
  params: string;
  port: number;
  tags: string | string[];
  runs: number;
  snapshotId: string;
  r2Id: string;
  ready: boolean;
  costPerExecution: number;
  userDeployment: any;
  userApiKeys: UserApiKey[];
}

export interface UserApiKey {
  id: number;
  key: string;
  createdAt: string;
}

export interface Params {
  [key: string]: {
    description: string;
    required: boolean;
  };
}
