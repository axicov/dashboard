"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ChevronDown,
  X,
  BellRing,
  Bot,
  Terminal,
  RadioTower,
  Clock,
  SlidersHorizontal,
  ArrowUpWideNarrow,
  SquareDashedKanban,
  LayoutGrid,
  CalendarRange,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatStarred } from "@/lib/utils";
import { recentAgents } from "@/constants";
import Link from "next/link";
import Sidebar from "@/components/sidebar";
import SearchComponent from "@/components/common/search-component";
import api from "@/utils/api";
import { useAppKitAccount } from "@reown/appkit/react";
import { ModelType } from "@/types/model";

export default function Dashboard() {
  const [agentCenterOpen, setAgentCenterOpen] = useState(false);

  const [agentData, setAgentData] = useState<ModelType[]>([]);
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

  useEffect(() => {
    console.log(address);
    if (address) {
      fetchModels();
    }
  }, [address]);

  return (
    <div className="grid grid-cols-6 h-full w-screen place-content-around ">
      <Sidebar />
      <div className="col-span-5">
        <div className="h-screen flex flex-col font-poppins">
          {/* Top Navigation */}
          <header className="border-border bg-background px-6 py-4 h-16">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <LayoutGrid />
                <span className="text-lg font-medium text-white">
                  Dashboard
                </span>
              </div>

              {/* Search */}
              <div className="flex items-center gap-2">
                <SearchComponent />
                {/* Profile */}
                <appkit-account-button />
                {/* Notification */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-[#202020] text-gray-400 hover:bg-[#313131] border h-8 w-8"
                >
                  <BellRing className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <div className="flex h-[calc(100vh-4rem)] px-6 py-2">
            {/* Inner curved block */}
            <div className="flex bg-[#1C1B1B]/70 border w-full rounded-2xl overflow-y-auto relative">
              {/* Toggle Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setAgentCenterOpen(!agentCenterOpen)}
                className="text-gray-400 hover:text-white right-5 top-1.5 w-7 h-7 absolute z-50 bg-[#313131] rounded-sm grid place-items-center"
              >
                {agentCenterOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <SquareDashedKanban className="w-4 h-4" />
                )}
              </Button>

              {/* Background Div */}
              <div className="absolute w-[300px] h-[300px] -top-20 -left-30 bg-radial from-[#FD356E] to-[#BC113B]/10 -z-10" />

              <motion.div
                animate={{
                  width: agentCenterOpen ? "75%" : "100%",
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-y-auto p-0 bg-[#1C1B1BB2] w-full backdrop-blur-xl"
              >
                <div className="flex h-10 items-center justify-between py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
                  <div className="flex items-center space-x-2 text-[#535353]">
                    <Bot className="w-4 h-4" />
                    <span className="text-xs">Explore AI Models</span>
                  </div>
                </div>

                {/* Main Modal */}
                <div className="flex items-center justify-between px-5 py-3">
                  <h1 className="text-xl font-bold text-white/90">AI Models</h1>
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
                <div className="flex-1 mt-[2px]">
                  <ScrollArea className="h-[calc(100vh-12rem)]">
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
                                      <h3 className="text-2xl font-poppins font-bold text-white">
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
                      <>
                        <div>
                          No agents are currently present in the marketplace
                        </div>
                      </>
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
                    className="lg:w-[25%] md:w-[30%] bg-[#1C1B1BB2] border-l backdrop-blur-3xl relative max-h-screen"
                  >
                    <div className="absolute bottom-0 right-0 h-[200px] w-[200px] bg-radial from-[#FFAE4C]/50 to-[#BC113B]/10 blur-2xl pointer-events-none" />
                    <div className="h-10 flex items-center justify-between py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
                      <div className="flex items-center text-[#535353] gap-2">
                        <RadioTower className="w-4 h-4" />
                        <span className="text-xs">
                          Deployed Agents Overview
                        </span>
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
                          {recentAgents.map((agent, index) => (
                            <motion.div
                              key={agent.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="flex items-center justify-between w-full border rounded-lg backdrop-blur-3xl transition-colors aspect-[26/7]"
                            >
                              <div className="flex justify-between p-2 w-full">
                                <div className="flex flex-col">
                                  <div className="h-8 flex items-center justify-center gap-3 mb-2 w-full">
                                    <Bot className="w-6 h-6 text-white" />
                                    <div className="text-sm font-medium text-white">
                                      {agent.name}
                                    </div>
                                  </div>
                                  <div className="w-full font-inter">
                                    <div className="text-xs text-gray-400 mb-1">
                                      Status :{" "}
                                      <span
                                        className={`${
                                          agent.status === "Running"
                                            ? "text-green-400"
                                            : agent.status === "Error"
                                            ? "text-red-400"
                                            : "text-yellow-400"
                                        }`}
                                      >
                                        {agent.status}
                                      </span>
                                    </div>
                                    <div className="text-xs text-gray-400">
                                      Last update :{" "}
                                      <span className="text-white">
                                        {agent.lastUpdate}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative">
                                  <Button
                                    variant="default"
                                    size="icon"
                                    className="text-gray-200 bg-[#313131] absolute bottom-0 border border-[#393939] right-0 hover:bg-[#313131]"
                                  >
                                    <Terminal className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
