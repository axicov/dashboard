import { Header } from "@/components/navigation/header";
import { notFound } from "next/navigation";
import AgentData from "@/components/sections/agent-data";

// TODO: Fix styling from store

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AgentPage({ params }: PageProps) {
  const { id } = await params;

  if (!id) {
    notFound();
  }

  return (
    <div className="h-screen w-full flex flex-col items-center bg-background font-poppins text-foreground">
      <Header 
        showSearch={false}
      />

      <div className="m-4 border rounded-2xl overflow-hidden bg-transparent max-h-[calc(100vh-5rem)] w-full max-w-[1440px] backdrop-blur-xs relative">
        <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] -z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" />

        <AgentData id={id} />
      </div>
    </div>
  );
}
