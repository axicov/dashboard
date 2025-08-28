import { DevHeader } from "@/components/dev/header";
import { Header } from "@/components/navigation/header";
import { Button } from "@/components/ui/button";
import { BotIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full bg-background">
      <Header
      className="w-full"
        showSearch={false}
        showAccountButton={true}
        showPageTitle={false}
        customTitle="Api Page"
        customIcon=<BotIcon/>
      />
      <div className="w-full px-24">{children}</div>
    </div>
  );
};

export default Layout;
