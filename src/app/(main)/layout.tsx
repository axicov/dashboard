"use client";

import { Header } from "@/components/common/header";
import { DialogProvider } from "@/components/providers/dialog-provider";
import { UIProvider } from "@/components/providers/ui-provider";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <UIProvider>
      <DialogProvider>
        <div className="max-w-screen flex items-center flex-col bg-background">
          <div className="w-screen">
            <Header />
          </div>
          <div className="w-screen max-w-[1440px] px-5">{children}</div>
        </div>
      </DialogProvider>
    </UIProvider>
  );
};

export default Layout;
