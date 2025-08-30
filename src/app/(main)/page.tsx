"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ChevronDown,
  X,
  Bot,
  Terminal,
  RadioTower,
  Clock,
  SlidersHorizontal,
  ArrowUpWideNarrow,
  SquareDashedKanban,
  CalendarRange,
  DiamondPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatStarred } from "@/lib/utils";
import Link from "next/link";
import api from "@/utils/api";
import { useAppKitAccount } from "@reown/appkit/react";
import { ModelType } from "@/types/model";
import { Header } from "@/components/navigation/header";

interface DeployedAgent {
  id: number;
  workflowId: string;
  workflowName: string;
  workflowDescription: string;
  workflowTags: string;
  workflowCreator: string;
  instanceId: string;
  deployedAt: string;
  environmentVars: string;
}

export default function Dashboard() {
  const [agentCenterOpen, setAgentCenterOpen] = useState(false);

  const [agentData, setAgentData] = useState<ModelType[]>([]);
  const [deployedAgents, setDeployedAgents] = useState<DeployedAgent[]>([]);
  const [loadingDeployedAgents, setLoadingDeployedAgents] = useState(false);
  const { address } = useAppKitAccount();

  const fetchModels = async () => {
    const signature = sessionStorage.getItem("signature");

    try {
      const { data } = await api.get(`/workflows`, {
        headers: {
          "X-Auth-Signature": signature,
          "X-Wallet-Address": address,
        },
      });

      console.log(data);

      if (data.success) {
        setAgentData(data.data.workflows);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchDeployedAgents = async () => {
    setLoadingDeployedAgents(true);
    const signature = sessionStorage.getItem("signature");

    try {
      const { data } = await api.get(`/users/deployed-agents`, {
        headers: {
          "X-Auth-Signature": signature,
          "X-Wallet-Address": address,
        },
      });

      if (data.success) {
        setDeployedAgents(data.data.deployedAgents);
      }
    } catch (err) {
      console.log(err);
      setDeployedAgents([]);
    } finally {
      setLoadingDeployedAgents(false);
    }
  };

  useEffect(() => {
    console.log(address);
    if (address) {
      fetchModels();
      fetchDeployedAgents();
    }
  }, [address]);

  return (
    <div className="h-full bg-[#19191C] w-full place-content-around ">
      {/* <Sidebar /> */}
      <div className="h-screen flex flex-col font-poppins">
        {/* Top Navigation */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-col h-[calc(100vh-4rem)] items-center justify-center px-6 py-2">
          {/* Inner curved block */}
          <div className="flex bg-[#1C1B1B]/50 border h-full w-full rounded-2xl overflow-hidden relative">
            {/* Toggle Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAgentCenterOpen(!agentCenterOpen)}
              className="text-gray-400 hover:text-white right-5 top-1.5 w-7 h-7 absolute z-50 bg-card rounded-sm grid place-items-center"
            >
              {agentCenterOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <SquareDashedKanban className="w-4 h-4" />
              )}
            </Button>

            {/* Background Div */}
            {/* <div className="absolute w-[300px] h-[300px] -top-10 -left-10 rounded-full bg-radial from-[#FD356E] to-[#BC113B]/10 z-0" /> */}
            <motion.div
              animate={{
                width: agentCenterOpen ? "75%" : "100%",
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-y-auto p-0 bg-[#1C1B1BB2] w-full backdrop-blur-[30px]"
            >
              <div className="flex h-10 items-center justify-between py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
                <div className="flex items-center space-x-2 text-[#535353]">
                  <Bot className="w-4 h-4" />
                  <span className="text-xs">Explore AI Agents</span>
                </div>
              </div>

              {/* Main Modal */}
              <div className="flex-1 mt-[2px]">
                <ScrollArea className="h-[calc(100vh-12rem)]">
                  <div className="w-full flex items-center justify-between p-6">
                    <h1 className="text-xl font-bold text-white/90">
                      AI Agents
                    </h1>
                    <div className="flex items-center space-x-2 text-[#DADADD]">
                      <div className="flex items-center justify-between bg-[#202021] border min-w-[200px] px-3 py-1 h-6 rounded-4xl">
                        <div className="flex items-center gap-2">
                          <ArrowUpWideNarrow className="w-4 h-4" />
                          <span className="text-xs">Workflow AI</span>
                        </div>
                        <X className="w-4 h-4" />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="bg-[#202020] border rounded-2xl h-6 w-12"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {agentData && agentData.length > 0 ? (
                    <>
                      <motion.div
                        className="grid gap-6 px-6 grid-cols-[repeat(auto-fit,minmax(150px,1fr))] sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]"
                        animate={{
                          gridTemplateColumns: !agentCenterOpen
                            ? "repeat(auto-fit, minmax(300px, 1fr))"
                            : "repeat(auto-fit, minmax(280px, 1fr))",
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        {agentData.map((model) => (
                          <motion.div
                            key={model.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: model.id * 0.1 }}
                          >
                            <Link href={`/agent/${model.id}`}>
                              <Card className="bg-[#29292961] w-full flex flex-col justify-between h-full">
                                <CardHeader className="flex flex-col gap-4">
                                  <div className="flex items-center justify-between h-8 w-full">
                                    <h3 className="text-2xl font-poppins font-bold text-white truncate">
                                      {model.name}
                                    </h3>

                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="text-white hover:text-[#dddddd] border-0 bg-transparent hover:bg-transparent"
                                      style={{
                                        backgroundImage:
                                          "url('/terminal_button.svg')",
                                        backgroundSize: "100% 100%",
                                        backgroundRepeat: "no-repeat",
                                        backgroundPosition: "center",
                                      }}
                                    >
                                      <Terminal className="w-4 h-4" />
                                    </Button>
                                  </div>
                                  <p className="text-gray-400 text-sm font-inter font-[400]">
                                    {model.description}
                                  </p>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-">
                                  <div className="flex flex-wrap gap-2 py-2">
                                    {model.tags &&
                                      JSON.parse(model.tags as string).map(
                                        (tag: string, index: number) => (
                                          <Badge
                                            key={index}
                                            variant="secondary"
                                            className="text-xs bg-[#3A2128] text-[#FF3E6E] rounded-full"
                                          >
                                            {tag.trim()}
                                          </Badge>
                                        )
                                      )}
                                  </div>
                                  <div className="flex items-center gap-3 text-sm py-2 border-t justify-between">
                                    <div className="flex items-center space-x-2 text-gray-400">
                                      {/* <Image
                                  src={model.status.imageUrl}
                                  alt={model.status.name}
                                  width={20}
                                  height={20}
                                  className="rounded-full w-5 h-5"
                                />
                                <span>{model.status.name}</span> */}
                                      {/* <div className="flex items-center space-x-2">
                                  <Link
                                    href={model.status.xUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className=""
                                  >
                                    <FaXTwitter className="w-4 h-4" />
                                  </Link>{" "}
                                  <Link
                                    href={model.status.webUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className=""
                                  >
                                    <Globe className="w-4 aspect-square inline-block" />
                                  </Link>
                                </div> */}
                                    </div>
                                    <div className="flex items-center justify-center">
                                      {/* <div className="h-0.5 w-0.5 bg-gray-400 rounded-full" /> */}
                                      <div className="flex items-center text-gray-400">
                                        <Star className="w-4 h-4 mr-2" />
                                        <span className="">
                                          {formatStarred(model.runs)}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-4 py-6">
                      <p className="text-white/60 text-lg">
                        No new workflows are deployed yet
                      </p>
                      <Button
                        className="flex cursor-pointer items-center text-white border-2 border-red-900 justify-center gap-3 px-4 p-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
                        // onClick={() => {
                        //   showDialog({
                        //     title: "Create an Api Key",
                        //     description:
                        //       "You are going to create an api key for which you'll have to sign a message",
                        //     onClick: () => createApiKey(),
                        //   });
                        // }}
                        style={{
                          background:
                            "linear-gradient(360deg, #BC113B -57.81%, rgba(86, 8, 27, 0) 100%)",
                        }}
                      >
                        <DiamondPlus className="text-white h-4 aspect-square" />
                        <p>Create Workflow</p>
                      </Button>
                    </div>
                  )}
                </ScrollArea>
              </div>
            </motion.div>
            {/* Agent Center Panel */}
            <AnimatePresence>
              {agentCenterOpen && (
                <motion.div
                  initial={{ x: 320, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 320, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="lg:w-[25%] md:w-[30%] bg-[#1C1B1BB2] border-l backdrop-blur-3xl relative"
                >
                  <div className="absolute bottom-0 right-0 h-[200px] w-[200px] bg-radial from-[#FFAE4C]/50 to-[#BC113B]/10 blur-2xl pointer-events-none" />
                  <div className="h-10 flex items-center justify-between py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
                    <div className="flex items-center text-[#535353] gap-2">
                      <RadioTower className="w-4 h-4" />
                      <span className="text-xs">Deployed Agents Overview</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-5 pt-3">
                    <h2 className="text-xl font-bold">Agent Center</h2>
                    <div className="flex items-center justify-between text-sm text-gray-400  bg-[#202020] border rounded-2xl px-3 py-1 w-30 h-5">
                      <div className="flex gap-2">
                        <CalendarRange className="w-4 h-4" />
                        <span className="text-xs">30 days</span>
                      </div>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="px-2 border rounded-2xl m-4 bg-[#29292961] backdrop-blur-3xl">
                    <div className="flex items-center text-white p-2 gap-2 h-16">
                      <Clock className="w-4 h-4" />
                      <div>
                        <div className="font-semibold text-xs">
                          Recently Deployed Agents
                        </div>
                        <div className="text-[10px] text-gray-500 font-[400] font-inter">
                          Status, Performance & Insights
                        </div>
                      </div>
                    </div>

                    <ScrollArea className="h-[calc(100vh-16rem)]">
                      <div className="space-y-3 p-2 mb-2">
                        {loadingDeployedAgents ? (
                          <div className="flex items-center justify-center py-8">
                            <div className="text-center">
                              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mx-auto mb-2"></div>
                              <p className="text-xs text-gray-400">
                                Loading deployed agents...
                              </p>
                            </div>
                          </div>
                        ) : deployedAgents.length === 0 ? (
                          <div className="text-center py-8">
                            <Bot className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                            <p className="text-sm text-gray-400 mb-2">
                              No agents deployed yet
                            </p>
                            <p className="text-xs text-gray-500">
                              Deploy your first agent to see it here
                            </p>
                          </div>
                        ) : (
                          deployedAgents.map((agent, index) => (
                            <Link key={agent.id} href={`/agent/${agent.id}`}>
                              <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between w-full mb-4 border rounded-lg backdrop-blur-3xl transition-colors p-3"
                              >
                                <div className="flex flex-col flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <Bot className="w-5 h-5 text-white" />
                                    <div className="text-sm font-medium text-white truncate">
                                      {agent.workflowName}
                                    </div>
                                  </div>

                                  <div className="text-xs text-gray-400 mb-2 line-clamp-2">
                                    {agent.workflowDescription}
                                  </div>

                                  {agent.workflowTags && (
                                    <div className="flex flex-wrap gap-1 mb-2">
                                      {JSON.parse(agent.workflowTags)
                                        .slice(0, 2)
                                        .map(
                                          (tag: string, tagIndex: number) => (
                                            <Badge
                                              key={tagIndex}
                                              variant="secondary"
                                              className="text-[10px] bg-[#3A2128] text-[#FF3E6E] rounded-full px-2 py-0.5"
                                            >
                                              {tag.trim()}
                                            </Badge>
                                          )
                                        )}
                                      {JSON.parse(agent.workflowTags).length >
                                        2 && (
                                        <Badge
                                          variant="secondary"
                                          className="text-[10px] bg-[#3A2128] text-[#FF3E6E] rounded-full px-2 py-0.5"
                                        >
                                          +
                                          {JSON.parse(agent.workflowTags)
                                            .length - 2}
                                        </Badge>
                                      )}
                                    </div>
                                  )}

                                  <div className="flex items-center justify-between text-xs">
                                    <div className="text-gray-400">
                                      Deployed:{" "}
                                      <span className="text-white">
                                        {new Date(
                                          agent.deployedAt
                                        ).toLocaleDateString()}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-6 w-6 text-gray-200 bg-[#313131] border border-[#393939] hover:bg-[#313131]"
                                      >
                                        <Terminal className="w-3 h-3" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          ))
                        )}
                      </div>
                      {/* changes */}
                    </ScrollArea>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
