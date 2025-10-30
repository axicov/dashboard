"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function DevHeader() {
  return (
    <header className="max-w-screen w-screen border-b flex items-center justify-center py-2">
      <div className="flex items-center justify-center w-full">
        <div className="flex items-center px-5 max-w-[1440px] w-full justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href={"/"}>
              <div className="flex items-center gap-2.5">
                <Image
                  src={"/Large-logo.svg"}
                  alt="Logo"
                  width={25}
                  height={25}
                  className="rounded-full"
                />
                <span className="text-xl font-semibold text-white">Axicov</span>
              </div>
            </Link>
          </div>

          {/* Search */}
          <div className="flex items-center gap-4">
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
            <appkit-account-button />
          </div>
        </div>
      </div>
    </header>
  );
}
