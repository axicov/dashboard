"use client";

import { Search, Bell, ChevronDown, BellRing, KeyRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import {
  useAppKit,
  useAppKitAccount,
  useDisconnect,
} from "@reown/appkit/react";
import { useAuthContext } from "../providers/auth-provider";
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
                  src={"/logo.svg"}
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
            {/* <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search"
              className="pl-10 bg-[#202020] text-white placeholder-gray-400 border w-63 h-8"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2"></div>
          </div> */}
            {/* Profile */}

            {/* Notification */}
            {/* <Button
            variant="ghost"
            size="icon"
            className="bg-[#202020] text-gray-400 hover:bg-[#313131] border h-8 w-8"
            onClick={logoutUser}
          >
            <BellRing className="w-4 h-4" />
          </Button> */}
            <Button
              asChild
              className="flex bg-primary/30 items-center text-white justify-center gap-3 px-6 rounded-full"
            >
              <Link href={"/api"}>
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
