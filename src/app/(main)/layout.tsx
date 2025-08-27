"use client";

import { DialogProvider } from "@/components/providers/dialog-provider";
import { UIProvider } from "@/components/providers/ui-provider";
import { AuthGuard } from "@/components/auth/AuthGuard";
import React from "react";
import { SidebarComponent } from "@/components/sidebar/sidebarComponent";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <UIProvider>
      <DialogProvider>
        <AuthGuard>
          <SidebarComponent>
            {children}
          </SidebarComponent>
        </AuthGuard>
      </DialogProvider>
    </UIProvider>
  );
};

export default Layout;
