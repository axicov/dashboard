import { Header } from "@/components/navigation/header";
import { ReadmeSection } from "@/components/sections/readme-section";
import { ReleasesSection } from "@/components/sections/releases-section";
import { AgentConfigSection } from "@/components/common/agent-config";
import { ExecutionOutputSection } from "@/components/chart/execution-output";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatStarred } from "@/lib/utils";
import { aiModels } from "@/constants";
import { Globe, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaXTwitter } from "react-icons/fa6";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AgentPage({ params }: PageProps) {
  const { id } = await params;
  const Model = aiModels.find((model) => model.id === parseInt(id));

  if (!Model) {
    notFound();
  }
  return (
    <div className="h-screen w-full bg-background font-poppins text-foreground">
      <Header />

      <div className="mx-4 mb-4 border rounded-2xl overflow-hidden bg-transparent max-h-[calc(100vh-5rem)] backdrop-blur-xs relative">
        <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] -z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" />

        {/* Upper nav */}
        <div className="flex h-10 items-center justify-between py-2 px-4 border-b bg-[#29292961] backdrop-blur-xl">
          <div className="flex items-center gap-2 text-[#FFFFFF]">
            <Image
              src="/carbon_model-alt.svg"
              alt="Agent Icon"
              width={18}
              height={18}
              className="inline-block"
            />
            <span className="text-xs">Model / {Model.name}</span>
          </div>
        </div>
        <ScrollArea className="h-[calc(100vh-10rem)]">
          {/* Title Section */}
          <div className="flex items-end justify-between p-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-lg font-semibold">{Model.name}</h1>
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
                    src={Model.creator}
                    alt="Creator Avatar"
                    width={16}
                    height={16}
                    className="inline-block rounded-full mr-1"
                  /> */}
                  <span className="text-xs font-[400]">{Model.creator}</span>
                  <Link
                    href={Model.creator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className=""
                  >
                    <FaXTwitter className="w-3 h-3" />
                  </Link>
                  <Link
                    href={Model.creator}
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
                  <span className="">{formatStarred(Model.runs)}</span>
                </span>
              </div>
              <p className="text-muted-foreground max-w-lg font-inter text-sm">
                {Model.description}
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
              <div className="flex w-full justify-evenly gap-6">
                <ReadmeSection model={Model} />
                <ReleasesSection model={Model} />
              </div>
            </TabsContent>

            <TabsContent value="playground" className="mt-6 bg-transparent">
              <div className="flex w-full justify-evenly gap-6">
                <AgentConfigSection model={Model} />
                <ExecutionOutputSection model={Model} />
              </div>
            </TabsContent>
          </Tabs>
        </ScrollArea>
      </div>
    </div>
  );
}
