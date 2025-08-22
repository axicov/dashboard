import { Header } from "@/components/common/header";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="max-w-screen flex items-center flex-col bg-background">
      <div className="w-screen">
        <Header />
      </div>

      <div className="w-screen max-w-[1440px] px-5">{children}</div>
    </div>
  );
};

export default Layout;
