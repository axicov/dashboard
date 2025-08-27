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
} from "lucide-react";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Playground = ({ data: model }: { data: ModelType }) => {
  const [envPairs, setEnvPairs] = useState<{ key: string; value: string }[]>(
    []
  );
  const [paramValues, setParamValues] = useState<Record<string, string>>({});
  const [executionContent, setExecutionContent] = useState("");
  const [params, setParams] = useState<Params>(JSON.parse(model.params));
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedApiKey, setSelectedApiKey] = useState<string>("");
  const [logContent, setLogContent] = useState<string[]>([]);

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
    }
  }, [model.environmentVars]);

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

  const updateEnvPair = (
    index: number,
    field: "key" | "value",
    value: string
  ) => {
    const newPairs = [...envPairs];
    newPairs[index][field] = value;
    setEnvPairs(newPairs);
  };

  const handleSave = () => {
    // Validation: Check API key selection if user has API keys
    if (model.userApiKeys && model.userApiKeys.length > 0 && !selectedApiKey) {
      console.error("Please select an API key");
      return;
    }

    if (model.userDeployment) {
      console.log("env", envPairs);
      console.log("mod", model);
      console.log("params", paramValues);
      console.log("selectedApiKey", selectedApiKey);
      // TODO: Execute workflow with selected API key (Bearer token)
    } else {
      console.log("env", envPairs);
      console.log("mod", model);
      console.log("params", paramValues);
      console.log("selectedApiKey", selectedApiKey);
      // TODO: Deploy first, then execute with selected API key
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
                  <div className="relative">
                    <div className="absolute left-0 h-8 grid place-items-center w-12 rounded-sm top-1/2 transform -translate-y-1/2 text-secondary bg-[#2D2C2C]">
                      Key
                    </div>
                    <div className="pl-14 !bg-transparent w-full text-white h-8 flex items-center border rounded">
                      {pair.key}
                    </div>
                  </div>
                  <Input
                    placeholder="Value"
                    value={pair.value}
                    onChange={(e) =>
                      updateEnvPair(index, "value", e.target.value)
                    }
                    className="!bg-transparent w-full text-white placeholder-gray-400 border h-8"
                  />
                </div>
              ))}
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
                className="w-full text-white bg-gradient-to-b from-[#BC113B] to-[#4D2933] hover:from-[#D01542] hover:to-[#5A2E3B] border-2 cursor-pointer transform hover:scale-[1.02] transition-all duration-200 ease-in-out"
                onClick={handleSave}
                disabled={model.userApiKeys.length === 0}
              >
                {model.userDeployment ? "Execute" : "Save & Execute"}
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
          <p className="text-md"></p>
          {!executionContent && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <FileQuestionMark size={48} className="text-gray-500" />
            </div>
          )}
        </section>
        {/* Logs */}
        <div className="text-lg font-semibold">Debug Logs</div>
        <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border h-96 relative">
          <Textarea
            value={logContent}
            className="h-full resize-none !bg-transparent border-none focus:ring-0 focus:outline-none"
          />
          {!logContent && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <FileQuestionMark size={48} className="text-gray-500" />
            </div>
          )}
        </section>
      </Card>
    </>
  );
};

export default Playground;
