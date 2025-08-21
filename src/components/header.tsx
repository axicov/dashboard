"use client";

import { Search, Bell, ChevronDown, BellRing } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import {
  useAppKit,
  useAppKitAccount,
  useDisconnect,
} from "@reown/appkit/react";

export function Header() {
  const { address } = useAppKitAccount();
  const { open } = useAppKit();

  const user = {
    name: "Ignation",
  };

  const dis = async () => {
    const { disconnect } = await useDisconnect();
    await disconnect();
  };

  return (
    <header className="border-border bg-background px-6 py-4 h-16">
      <div className="flex items-center justify-between">
        {/* Logo */}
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

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search"
              className="pl-10 bg-[#202020] text-white placeholder-gray-400 border w-63 h-8"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2"></div>
          </div>
          {/* Profile */}
          <div className="flex items-center justify-between bg-[#202020] border w-42 h-8 px-3 py-2 rounded-lg">
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback className="bg-purple-500 text-white text-xs">
                  Ig
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold">
                {address?.slice(2, 7)}
              </span>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
          {/* Notification */}
          <Button
            variant="ghost"
            size="icon"
            className="bg-[#202020] text-gray-400 hover:bg-[#313131] border h-8 w-8"
            onClick={dis}
          >
            <BellRing className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
