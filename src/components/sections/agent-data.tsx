"use client";

import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReadmeSection } from "@/components/sections/readme-section";
import { ReleasesSection } from "@/components/sections/releases-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppKitAccount } from "@reown/appkit/react";
import { useRouter } from "next/navigation";
import api from "@/utils/api";
import Image from "next/image";
import { ScrollArea } from "../ui/scroll-area";
import { ModelType } from "@/types/model";
import Playground from "./playground";
import { Copy, Check } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const AgentData = ({ id }: { id: string }) => {
  const { address } = useAppKitAccount();
  const router = useRouter();
  const [agentData, setAgentData] = useState<ModelType>();
  const [loading, setLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const fetchData = async () => {
    setLoading(true);
    const signature = sessionStorage.getItem("signature");

    try {
      const { data } = await api.get(`/workflows/${id}`, {
        headers: {
          "X-Auth-Signature": signature,
          "X-Wallet-Address": address,
        },
      });

      // console.log(data);

      if (data.success) {
        setAgentData(data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) {
      router.push("/");
    }

    if (address) {
      fetchData();
    }
  }, [address, id]);

  useEffect(() => {
    console.log(agentData);
  }, [agentData]);

  const handleCopyUrl = async () => {
    const fullUrl = `${agentData?.userDeployment?.url}/start`;
    if (fullUrl) {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const truncateUrl = (url: string, maxLength: number = 40) => {
    if (!url || url.length <= maxLength) return url;
    const halfLength = Math.floor(maxLength / 2);
    return `${url.slice(0, halfLength)}...${url.slice(-halfLength)}`;
  };

  return (
    <>
      <div className="flex h-10 items-center justify-between py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
        <div className="flex items-center gap-2 text-[#FFFFFF]">
          <Image
            src="/carbon_model-alt.svg"
            alt="Agent Icon"
            width={18}
            height={18}
            className="inline-block"
          />
          <span className="text-xs text-poppins">
            Model / {agentData?.name || "Loading..."}
          </span>
        </div>
      </div>
      <ScrollArea className="h-[calc(100vh-10rem)]">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-gray-400">Loading agent data...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Title Section */}
            <div className="flex items-end justify-between p-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-lg font-semibold">{agentData?.name}</h1>
                  <Badge
                    variant="default"
                    className="border-[#48121F] text-[10px] bg-transparent text-[#FF3E6E]"
                  >
                    Public
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-[400]">
                      {typeof agentData?.creator === "object"
                        ? (agentData?.creator as any)?.wallet
                        : agentData?.creator}
                    </span>
                  </div>
                  {/* <div className="flex flex-col w-1 h-1 bg-[#9A9A9A] rounded-full" />
                  <span className="flex items-center text-gray-400">
                    <Star className="w-4 h-4 mr-2" />
                    <span className="">
                      {formatStarred(agentData?.runs || 0)}
                    </span>
                  </span> */}
                </div>
                <p className="text-muted-foreground max-w-lg font-inter text-sm">
                  {agentData?.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {/* <Button className="bg-transparent border text-xs gap-2 text-white">
                  <Star /> <span className="text-xs font-inter">Star</span>
                </Button> */}
                <Dialog>
                  <form>
                    <DialogTrigger asChild>
                      <Button
                        className="text-white aspect-[73/16]"
                        style={{
                          backgroundImage: "url('/apiButtom.svg')",
                          backgroundColor: "transparent",
                          backgroundSize: "cover",
                          backgroundPosition: "center center",
                        }}
                      >
                        Run as API →
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[550px]">
                      <DialogHeader>
                        <DialogTitle>API Endpoint</DialogTitle>
                        <DialogDescription>
                          Use this URL to access your agent via API. Copy the
                          endpoint below to integrate it into your application.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">
                          API URL
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-secondary/50 border rounded-md px-3 py-2 font-mono text-sm">
                            {truncateUrl(`${agentData?.userDeployment?.url}/start`)}
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={handleCopyUrl}
                            className="shrink-0"
                          >
                            {copied ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Close</Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </form>
                </Dialog>
              </div>
            </div>
            {/* Tabs */}
            <Tabs defaultValue="readme" className="w-full p-4 gap-0">
              <TabsList className="grid w-full max-w-md grid-cols-2 bg-transparent p-0">
                <TabsTrigger value="readme">README</TabsTrigger>
                <TabsTrigger value="playground">Playground</TabsTrigger>
              </TabsList>

              <TabsContent
                value="readme"
                className="pt-6 border-t bg-transparent"
              >
                {agentData && (
                  <div className="flex w-full justify-evenly gap-6">
                    <ReadmeSection model={agentData} />
                    <ReleasesSection model={agentData} />
                  </div>
                )}
              </TabsContent>

              <TabsContent
                value="playground"
                className="pt-6 border-t bg-transparent"
              >
                {/* Playground */}
                {agentData && (
                  <div className="flex w-full justify-evenly gap-6">
                    <Playground data={agentData} />
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </>
        )}
      </ScrollArea>
    </>
  );
};

export default AgentData;
