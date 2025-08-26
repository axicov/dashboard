import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ModelType, Params } from "@/types/model";
import { FileQuestionMark, FileTerminal, PlusCircle } from "lucide-react";
import React, { useEffect, useState } from "react";

const Playground = ({ data: model }: { data: ModelType }) => {
  const [envFile, setEnvFile] = useState<File | null>(null);
  const [envPairs, setEnvPairs] = useState<{ key: string; value: string }[]>(
    []
  );
  const [customPrompt, setCustomPrompt] = useState("");
  const [executionContent, setExecutionContent] = useState("");

  // Initialize environment variables from model
  useEffect(() => {
    const modelEnvPairs = Object.entries(model.environmentVars ?? {}).map(
      ([key, value]) => ({ key, value })
    );
    if (modelEnvPairs.length > 0) {
      setEnvPairs(modelEnvPairs);
    }
  }, [model.environmentVars]);

  const handleEnvFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.name.endsWith(".env")) {
      setEnvFile(file);
    }
  };

  const addEnvPair = () => {
    setEnvPairs([...envPairs, { key: "", value: "" }]);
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

  console.log("mod", model);

  const params = JSON.parse(model.params) as Params;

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
                      value={customPrompt}
                      required={params[key].required || false}
                      onChange={(e) => setCustomPrompt(e.target.value)}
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
                    <Input
                      placeholder="CLIENT_KEY"
                      value={pair.key}
                      onChange={(e) =>
                        updateEnvPair(index, "key", e.target.value)
                      }
                      className="pl-14 !bg-transparent w-full text-white placeholder-gray-400 border h-8"
                    />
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
              <Button
                onClick={addEnvPair}
                className="bg-[#202020] text-white w-6/12 self-end font-semibold text-xs"
              >
                <PlusCircle /> Add another
              </Button>
            </div>
          </div>
          <div className="text-center text-gray-400">or</div>
          <div className="grid grid-cols-3 gap-5">
            <div className="">
              <div className="border border-dashed rounded-lg p-4 text-center">
                <input
                  type="file"
                  accept=".env"
                  onChange={handleEnvFileChange}
                  className="hidden"
                  id="env-upload"
                />
                <label
                  htmlFor="env-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <div className="text-gray-400">
                    {envFile ? (
                      <span className="text-white">✓ {envFile.name}</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div>
                          <FileTerminal />
                        </div>
                        <div className="text-xs">Import .env</div>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>
            <div className="px-2 text-secondary text-[10px] flex items-center">
              {" "}
              or paste the .env content above{" "}
            </div>
            <div className="flex items-center">
              <Button className="w-full text-white bg-gradient-to-b from-[#BC113B] to-[#4D2933]">
                Save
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
        {/* <div className="text-lg font-semibold">Debug Logs</div>
      <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border h-96 relative">
        <Textarea
          value={logContent}
          onChange={(e) => setlogContent(e.target.value)}
          className="h-full resize-none !bg-transparent border-none focus:ring-0 focus:outline-none"
        />
        {!logContent && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <FileQuestionMark size={48} className="text-gray-500" />
          </div>
        )}
      </section> */}
      </Card>
    </>
  );
};

export default Playground;
