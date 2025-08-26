import { DevHeader } from "@/components/dev/header";
import { Header } from "@/components/navigation/header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full bg-background">
      <Header
      className="w-full"
        showSearch={false}
        showAccountButton={true}
        rightSection={
          <Button
            asChild
            className="flex bg-primary/30 items-center text-white justify-center gap-3 px-6 rounded-full"
          >
            <Link href={"/dev/api"}>
              <>
                <p>Api Keys</p>
              </>
            </Link>
          </Button>
        }
      />
      <div className="w-full px-24">{children}</div>
    </div>
  );
};

export default Layout;
