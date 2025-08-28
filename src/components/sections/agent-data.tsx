"use client";

import React, { useEffect, useState } from "react";
import { Globe, Star } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatStarred } from "@/lib/utils";
import { ReadmeSection } from "@/components/sections/readme-section";
import { ReleasesSection } from "@/components/sections/releases-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaXTwitter } from "react-icons/fa6";
import { useAppKitAccount } from "@reown/appkit/react";
import { useRouter } from "next/navigation";
import api from "@/utils/api";
import Image from "next/image";
import { ScrollArea } from "../ui/scroll-area";
import { ModelType } from "@/types/model";
import Playground from "./playground";

const AgentData = ({ id }: { id: string }) => {
  const { address } = useAppKitAccount();
  const router = useRouter();
  const [agentData, setAgentData] = useState<ModelType>();
  const [loading, setLoading] = useState<boolean>(true);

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

      console.log(data);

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
                    {/* <Image
                    src={agentData.creator}
                    alt="Creator Avatar"
                    width={16}
                    height={16}
                    className="inline-block rounded-full mr-1"
                  /> */}
                    <span className="text-xs font-[400]">
                      {typeof agentData?.creator === "object"
                        ? (agentData?.creator as any)?.wallet
                        : agentData?.creator}
                    </span>
                    <Link
                      href={agentData?.creator || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=""
                    >
                      <FaXTwitter className="w-3 h-3" />
                    </Link>
                    <Link
                      href={agentData?.creator || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=""
                    >
                      <Globe className="w-3 aspect-square inline-block" />
                    </Link>
                  </div>
                  <div className="flex flex-col w-1 h-1 bg-[#9A9A9A] rounded-full" />
                  <span className="flex items-center text-gray-400">
                    <Star className="w-4 h-4 mr-2" />
                    <span className="">
                      {formatStarred(agentData?.runs || 0)}
                    </span>
                  </span>
                </div>
                <p className="text-muted-foreground max-w-lg font-inter text-sm">
                  {agentData?.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button className="bg-transparent border text-xs gap-2 text-white">
                  <Star /> <span className="text-xs font-inter">Star</span>
                </Button>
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
              </div>
            </div>
            {/* Tabs */}
            <Tabs defaultValue="readme" className="w-full p-4 gap-0">
              <TabsList className="grid w-full max-w-md grid-cols-2 bg-transparent p-0">
                <TabsTrigger value="readme">[ README ]</TabsTrigger>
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

              <TabsContent value="playground" className="mt-6 bg-transparent">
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
