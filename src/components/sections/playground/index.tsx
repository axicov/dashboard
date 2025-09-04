import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ModelType, Params, UserApiKey } from "@/types/model";
import {
  FileQuestionMark,
  FileTerminal,
  PlusCircle,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useDialog } from "@/components/providers/dialog-provider";
import { useAppKitAccount } from "@reown/appkit/react";
import { Address } from "viem";
import { useSignMessage } from "wagmi";
import api from "@/utils/api";
import { useUI } from "@/components/providers/ui-provider";

const Playground = ({ data: model }: { data: ModelType }) => {
  const [envPairs, setEnvPairs] = useState<{ key: string; value: string }[]>(
    []
  );
  const [paramValues, setParamValues] = useState<Record<string, string>>({});
  const [executionContent, setExecutionContent] = useState("");
  const [params, setParams] = useState<Params>(JSON.parse(model.params));

  const [selectedApiKey, setSelectedApiKey] = useState<string>("");
  const [logContent, setLogContent] = useState<string[]>([]);
  const [deploymentId, setDeploymentId] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<boolean[]>([]);
  const [isDeployed, setIsDeployed] = useState<boolean>(!!model.userDeployment);
  const [deploymentEnvVars, setDeploymentEnvVars] = useState<
    { key: string; value: string }[]
  >([]);

  const { showDialog, hideDialog } = useDialog();
  const { address } = useAppKitAccount();
  const { signMessageAsync } = useSignMessage();

  const { loading, setLoading } = useUI();

  // Helper function for API key display formatting
  const formatApiKeyDisplay = (key: string): string => {
    if (key.length <= 11) return key;
    return `${key.substring(0, 8)}...${key.slice(-3)}`;
  };

  // Initialize environment variables from model
  useEffect(() => {
    const modelEnvPairs = model.environmentVars
      ? model.environmentVars.map((key) => ({ key, value: "" }))
      : [];

    if (modelEnvPairs.length > 0) {
      setEnvPairs(modelEnvPairs);
      setVisibility(new Array(modelEnvPairs.length).fill(true));
    }
  }, [model.environmentVars]);

  // Initialize deployment state
  useEffect(() => {
    if (model.userDeployment) {
      setDeploymentId(model.userDeployment.id);
      setIsDeployed(true);
      // Parse and lock environment variables
      const existingEnvVars = model.userDeployment.environmentVars
        ? JSON.parse(model.userDeployment.environmentVars)
        : [];
      setDeploymentEnvVars(existingEnvVars);
    }
  }, [model.userDeployment]);

  // Initialize parameter values
  useEffect(() => {
    const initialValues: Record<string, string> = {};
    Object.keys(params).forEach((key) => {
      initialValues[key] = "";
    });
    setParamValues(initialValues);
  }, [params]);

  // Auto-select first API key if only one exists
  useEffect(() => {
    if (
      model.userApiKeys &&
      model.userApiKeys.length === 1 &&
      !selectedApiKey
    ) {
      setSelectedApiKey(model.userApiKeys[0].key);
    }
  }, [model.userApiKeys, selectedApiKey]);

  useEffect(() => {
    if (isDeployed && deploymentEnvVars.length > 0) {
      // Use deployment env vars (read-only)
      setEnvPairs(deploymentEnvVars);
      setVisibility(new Array(deploymentEnvVars.length).fill(true));
    } else if (model.environmentVars) {
      // Use model env vars (editable)
      const modelEnvPairs = model.environmentVars.map((key) => ({
        key,
        value: "",
      }));
      setEnvPairs(modelEnvPairs);
      setVisibility(new Array(modelEnvPairs.length).fill(true));
    }
  }, [model.environmentVars, isDeployed, deploymentEnvVars]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogContent((prev) => [...prev, `[${timestamp}] ${message}`]);
  };

  const executeWorkflow = async (deploymentId: string) => {
    addLog("Sending request to agent...");
    try {
      if (!loading) {
        setLoading(true);
      }
      const response = await api.post(
        `/workflows/${deploymentId}/execute`,
        paramValues,
        {
          headers: { Authorization: `Bearer ${selectedApiKey}` },
        }
      );
      addLog("Request handled successfully");
      setExecutionContent(JSON.stringify(response.data.data, null, 2));
    } catch (error: any) {
      addLog(
        `Execution failed: ${error.response?.data?.message || error.message}`
      );
      throw error;
    }
  };

  const validateForm = (): boolean => {
    // Check required params

    for (const [key, config] of Object.entries(params)) {
      if (config.required && !paramValues[key]?.trim()) {
        addLog(`Missing required parameter: ${key}`);
        return false;
      }
    }

    // Check API key selection
    if (model.userApiKeys?.length > 0 && !selectedApiKey) {
      addLog("Please select an API key");
      return false;
    }

    return true;
  };

  const isFormValid = useMemo(() => {
    // Check required params
    if (isDeployed) {
      for (const [key, config] of Object.entries(params)) {
        if (config.required && !paramValues[key]?.trim()) return;
        false;
      }
    }

    // Check API key selection
    if (model.userApiKeys?.length > 0 && !selectedApiKey) return;
    false;

    // Check env vars only if not deployed
    if (!isDeployed) {
      for (const pair of envPairs) {
        if (pair.key && !pair.value.trim()) return false;
      }
    }

    return true;
  }, [
    params,
    paramValues,
    selectedApiKey,
    model.userApiKeys,
    envPairs,
    isDeployed,
  ]);

  const deployWorkflow = async (): Promise<string> => {
    addLog("Creating deployment in isolated space...");

    return new Promise((resolve, reject) => {
      const timestamp = Date.now();
      const message = `Executing deployment of ${model.name} at 
  timestamp: ${timestamp}`;

      showDialog({
        title: "Deploy Workflow",
        description:
          "You need to sign a message to deploy this workflow to an isolated environment",
        onClick: async () => {
          try {
            setLoading(true);
            const signature = await signMessageAsync({
              message,
              account: address as Address,
            });

            const response = await api.post("/workflows/deploy", {
              snapshotId: model.snapshotId,
              environmentVars: envPairs.map((pair) => [pair.key, pair.value]),
              wallet: address,
              signature,
              message,
              timestamp,
            });

            const newDeploymentId = response.data.data.deploymentId;
            setDeploymentId(newDeploymentId);
            setIsDeployed(true);
            setDeploymentEnvVars([...envPairs]); // Lock current env vars

            addLog("Deployment created successfully");
            hideDialog();
            resolve(newDeploymentId);
          } catch (error: any) {
            addLog(`Deployment failed: ${error.message}`);
            hideDialog();
            reject(error);
          }
        },
      });
    });
  };

  const updateEnvPair = (
    index: number,
    field: "key" | "value",
    value: string
  ) => {
    const newPairs = [...envPairs];
    newPairs[index][field] = value;
    setEnvPairs(newPairs);
  };

  const toggleVisibility = (index: number) => {
    const newVisibility = [...visibility];
    newVisibility[index] = !newVisibility[index];
    setVisibility(newVisibility);
  };

  const handleSave = async () => {
    setLogContent([]);
    setExecutionContent("");

    if (!validateForm()) return;

    try {
      let currentDeploymentId = deploymentId;

      // Only deploy if not already deployed
      if (!isDeployed || !deploymentId) {
        currentDeploymentId = await deployWorkflow();
      } else {
        // Execute workflow
        await executeWorkflow(currentDeploymentId!);
      }
    } catch (error: any) {
      addLog(`Operation failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // const params = JSON.parse(model.params) as Params;

  return (
    <>
      <Card className="p-4 flex-1 bg-card gap-4">
        <div className="text-lg font-semibold">Agent Configuration</div>
        {/* Agent Configuration */}
        <section className="p-4 bg-card flex flex-col gap-8 rounded-xl font-inter border">
          {/* Agent Input */}

          {model.params &&
            Object.keys(params).map((key, idx: number) => (
              <div key={idx} className="grid grid-cols-3 gap-5">
                <div>
                  <p className="text-white text-sm font-semibold">
                    {key || ""}
                  </p>
                  <p className="text-secondary text-xs font-[400] font-inter">
                    {params[key].description}
                  </p>
                </div>
                <div className="col-span-2 gap-2 flex flex-col">
                  <div className="col-span-2 gap-2 flex flex-col">
                    <Textarea
                      placeholder={params[key].description || ""}
                      value={paramValues[key] || ""}
                      required={params[key].required || false}
                      onChange={(e) =>
                        setParamValues((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                      className="!bg-transparent"
                    />
                  </div>
                </div>
              </div>
            ))}
        </section>
        {/* Env section */}

        <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border">
          <div className="grid grid-cols-3 gap-5">
            <div>
              <p className="text-white text-sm font-semibold">
                Env Configuration
              </p>
              <p className="text-secondary text-xs font-[400] font-inter">
                Configure the runtime and integrations your agent needs to
                operate.
              </p>
            </div>
            <div className="col-span-2 gap-2 flex flex-col">
              {envPairs.map((pair, index) => (
                <div key={index} className="gap-2 flex flex-col">
                  {!isDeployed && (
                    <>
                      <div className="relative">
                        <div className="absolute left-0 h-8 grid place-items-center w-12 rounded-sm top-1/2 transform -translate-y-1/2 text-secondary bg-[#2D2C2C]">
                          Key
                        </div>
                        <div className="pl-14 !bg-transparent w-full text-white h-8 flex items-center border rounded">
                          {pair.key}
                        </div>
                      </div>
                      <div className="relative">
                        <Input
                          placeholder="Value"
                          type={visibility[index] ? "password" : "text"}
                          value={pair.value}
                          onChange={(e) =>
                            updateEnvPair(index, "value", e.target.value)
                          }
                          className="!bg-transparent w-full text-white 
    placeholder-gray-400 border h-8 pr-10"
                          disabled={isDeployed} // Disable if already deployed
                          readOnly={isDeployed}
                        />
                        <button
                          type="button"
                          onClick={() => toggleVisibility(index)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {visibility[index] ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
              {isDeployed && (
                <p className="text-yellow-400 text-xs mt-1">
                  Environment variables locked after deployment
                </p>
              )}
              {/* <Button
                onClick={addEnvPair}
                className="bg-[#202020] text-white w-6/12 self-end font-semibold text-xs"
              >
                <PlusCircle /> Add another
              </Button> */}
            </div>
          </div>
          {/* Select The Api Key */}
          <div className="grid grid-cols-3 gap-5">
            <div>
              <p className="text-white text-sm font-semibold">Api Keys</p>
              <p className="text-secondary text-xs font-[400] font-inter">
                Select The Api Key you want to use for your request
              </p>
            </div>

            <div className="col-span-2 gap-2 flex flex-col">
              {model.userApiKeys && model.userApiKeys.length > 0 ? (
                // Show Select Dropdown
                <Select
                  value={selectedApiKey}
                  onValueChange={setSelectedApiKey}
                >
                  <SelectTrigger className="!bg-transparent border text-white h-8 w-full">
                    <SelectValue placeholder="Select API Key for execution" />
                  </SelectTrigger>
                  <SelectContent>
                    {model.userApiKeys.map((apiKey) => (
                      <SelectItem key={apiKey.id} value={apiKey.key}>
                        {formatApiKeyDisplay(apiKey.key)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                // Show Create API Key Button
                <Button
                  asChild
                  className="flex items-center justify-center gap-2 h-8 text-white border transition-all duration-200 hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(360deg, #BC113B -57.81%, rgba(86, 8, 27, 0) 100%)",
                  }}
                >
                  <Link href={"/dev/api"}>
                    <>
                      <KeyRound className="h-4 w-4" />
                      Create API Key
                    </>
                  </Link>
                </Button>
              )}
            </div>
          </div>
          {/* <div className="text-center text-gray-400">or</div> */}
          <div className="grid grid-cols-3  gap-5">
            <div className="flex items-center col-span-3">
              <Button
                className="w-full text-white bg-gradient-to-b from-[#BC113B] 
  to-[#4D2933] hover:from-[#D01542] hover:to-[#5A2E3B] border-2 
  cursor-pointer transform hover:scale-[1.02] transition-all 
  duration-200 ease-in-out"
                onClick={handleSave}
                disabled={!isFormValid || loading}
              >
                {loading ? "Processing..." : isDeployed ? "Execute" : "Deploy"}
              </Button>
            </div>
          </div>
        </section>
      </Card>

      {/* execution output */}
      <Card className="p-4 flex-1 bg-card gap-4">
        <div className="text-lg font-semibold">Execution Output</div>
        {/* Output section */}
        <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border min-h-96 h-auto relative">
          {!executionContent ? (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <FileQuestionMark size={48} className="text-gray-500" />
            </div>
          ) : (
            <div className="text-md text-green-300">
              <pre className="whitespace-pre-wrap break-words overflow-wrap-anywhere">
                {JSON.stringify(JSON.parse(executionContent), null, 2)}
              </pre>
            </div>
          )}
        </section>
        {/* Logs */}
        <div className="text-lg font-semibold">Debug Logs</div>
        <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border min-h-20 relative">
          {logContent.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <FileQuestionMark size={48} className="text-gray-500" />
            </div>
          ) : (
            <div className="space-y-1">
              {logContent.map((log: string, idx: number) => (
                <div key={idx} className="text-xs">
                  {log}
                </div>
              ))}
            </div>
          )}
        </section>
      </Card>
    </>
  );
};

export default Playground;
