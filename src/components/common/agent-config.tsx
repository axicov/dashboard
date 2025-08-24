"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { FileTerminal, FolderArchive, PlusCircle } from "lucide-react";
import { ModelType } from "@/types/model";

interface AgentConfigSectionProps {
  model: ModelType;
}

export function AgentConfigSection({ model }: AgentConfigSectionProps) {
  const [temperature, setTemperature] = useState([50]);
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [envFile, setEnvFile] = useState<File | null>(null);
  const [envPairs, setEnvPairs] = useState([{ key: "", value: "" }]);
  const [agentId, setAgentId] = useState(model.id.toString());
  const [customPrompt, setCustomPrompt] = useState(model.description);

  // Initialize environment variables from model
  useEffect(() => {
    const modelEnvPairs = Object.entries(model.environmentVars).map(
      ([key, value]) => ({ key, value })
    );
    if (modelEnvPairs.length > 0) {
      setEnvPairs(modelEnvPairs);
    }
  }, [model.environmentVars]);

  const handleZipFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.name.endsWith(".zip")) {
      setZipFile(file);
    }
  };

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

  return (
    <Card className="p-4 flex-1 bg-card gap-4">
      <div className="text-lg font-semibold">Agent Configuration</div>
      {/* Agent Configuration */}
      <section className="p-4 bg-card flex flex-col gap-8 rounded-xl font-inter border">
        {/* Agnet Input */}
        <div className="grid grid-cols-3 gap-5">
          <div>
            <p className="text-white text-sm font-semibold">Agent Input</p>
            <p className="text-secondary text-xs font-[400] font-inter">
              Add prompts, parameters, and data for your agent.
            </p>
          </div>
          <div className="col-span-2 gap-2 flex flex-col">
            <Select>
              <SelectTrigger className="w-full !bg-transparent">
                <SelectValue placeholder="Select AI Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="assistant">Assistant</SelectItem>
                <SelectItem value="analyst">Analyst</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="researcher">Researcher</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full !bg-transparent">
                <SelectValue placeholder="Service Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="assistant">Assistant</SelectItem>
                <SelectItem value="analyst">Analyst</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="researcher">Researcher</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {/* Upload .zip file */}
        <div className="grid grid-cols-3 gap-5">
          <div>
            <p className="text-white text-sm font-semibold">
              Upload the .zip file [Optional]
            </p>
            <p className="text-secondary text-xs font-[400] font-inter">
              Upload packaged code, configs, or resources for agent.
            </p>
          </div>
          <div className="col-span-2 gap-2 flex flex-col">
            <div className="border border-dashed rounded-lg p-4 text-center">
              <input
                type="file"
                accept=".zip"
                onChange={handleZipFileChange}
                className="hidden"
                id="zip-upload"
              />
              <label
                htmlFor="zip-upload"
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <div className="text-gray-400">
                  {zipFile ? (
                    <span className="text-white">✓ {zipFile.name}</span>
                  ) : (
                    <div className="flex flex-col justify-evenly items-center aspect-square">
                      <div>
                        <FolderArchive />
                      </div>
                      <div className="text-xs font-inter font-semibold">
                        Upload a zip file
                      </div>
                    </div>
                  )}
                </div>
              </label>
            </div>
            <p className="font-inter text-[10px] font-[400] text-secondary">
              Max file size: 10Mb. File type - .zip only
            </p>
          </div>
        </div>
        {/* Parameters */}
        <div className="grid grid-cols-3 gap-5">
          <div>
            <p className="text-white text-sm font-semibold">Parameters</p>
            <p className="text-secondary text-xs font-[400] font-inter">
              Configure inputs that shape your agent's workflow.
            </p>
          </div>
          <div className="col-span-2 gap-2 flex flex-col">
            <div className="relative">
              <div className="absolute left-0 h-8 grid place-items-center w-8 rounded-sm top-1/2 transform -translate-y-1/2 text-secondary bg-[#2D2C2C]">
                id
              </div>
              <Input
                placeholder="0xxx789"
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                className="pl-10 !bg-transparent w-full text-white placeholder-gray-400 border h-8"
              />
            </div>
            <Textarea
              placeholder="Input Prompt"
              value={JSON.stringify(model.params, null, 2)}
              readOnly
              className="!bg-transparent"
            />
          </div>
        </div>
        {/* Temperature */}
        <div className="grid grid-cols-3 gap-5">
          <div>
            <p className="text-white text-sm font-semibold">Temperature</p>
            <p className="text-secondary text-xs font-[400] font-inter">
              Control randomness in your agent's responses.
            </p>
          </div>
          <div className="col-span-2 gap-5 flex">
            <Slider
              value={temperature}
              onValueChange={setTemperature}
              max={100}
              min={0}
              step={1}
              className="w-full"
              style={
                {
                  "--slider-bg": "#382424C4",
                  "--slider-border": "2px solid #B5133B",
                  "--slider-range-bg":
                    "linear-gradient(to right, #4D2933, #BC113B)",
                  "--slider-track-bg":
                    "linear-gradient(to right, #4D2933, #BC113B)",
                } as React.CSSProperties
              }
            />
            <div className="flex flex-col gap-3 text-right">
              <p className="text-sm">Max tokens</p>
              <Input
                disabled
                value={temperature[0]}
                onChange={(e) => setTemperature([Number(e.target.value)])}
                className="w-20 h-9 !bg-card text-white border p-3 text-center"
                type="number"
                min={0}
                max={100}
              />
            </div>
          </div>
        </div>
        {/* Custom Prompt */}
        <div className="grid grid-cols-3 gap-5">
          <div>
            <p className="text-white text-sm font-semibold">Custom Prompt</p>
            <p className="text-secondary text-xs font-[400] font-inter">
              Define a custom instruction for your agent's execution.
            </p>
          </div>
          <div className="col-span-2 gap-2 flex flex-col">
            <Textarea
              placeholder="Custom Prompt"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="!bg-transparent"
            />
          </div>
        </div>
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
  );
}
