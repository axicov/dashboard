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
    <div className="h-screen w-full bg-background relative font-poppins text-foreground">
      <Header />

      <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" />
      <div className="mx-4 mb-4 border rounded-2xl overflow-hidden bg-card/30 max-h-[calc(100vh-5rem)] z-20 backdrop-blur-3xl relative">
        <AgentData id={id} />
      </div>
    </div>
  );
}
