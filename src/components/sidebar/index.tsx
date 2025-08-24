"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Workflow,
  Settings,
  MessageSquare,
  LayoutGrid,
  Bot,
  ScrollText,
  DiamondPlus,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { sidebarLinks } from "@/constants";

const getIcon = (iconName: string) => {
  const iconMap = {
    LayoutGrid: LayoutGrid,
    Bot: Bot,
    Workflow: Workflow,
    ScrollText: ScrollText,
    Settings: Settings,
  };
  const IconComponent = iconMap[iconName as keyof typeof iconMap];
  return IconComponent ? <IconComponent className="w-4 h-4" /> : null;
};

const Sidebar = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = usePathname();
  return (
    <motion.div
      initial={false}
      //   animate={{ width: sidebarCollapsed ? 80 : 400 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="border-r  col-span-1 flex flex-col h-screen font-poppins"
    >
      {/* Logo */}
      <div className="flex items-center space-x-2 h-16 border-b px-4">
        <Image
          src={"/logo.svg"}
          alt="Logo"
          width={24}
          height={24}
          className="rounded-full"
        />
        <span className="text-xl font-bold text-white">Axicov</span>
      </div>

      {/* Add Workflow */}
      <div className="p-4 h-26 flex border-b flex-col gap-[14px]">
        <div className="text-xs text-gray-400 uppercase tracking-wider">
          {!sidebarCollapsed && "Create Agent"}
        </div>
        <Button
          className="w-full aspect-[5/1] py-4 px-2 text-white hover:text-[#DDDDDD] justify-start border-0 bg-transparent"
          style={{
            backgroundImage: "url('/primary_button.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
          // onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          <DiamondPlus className="w-4 h-4" />
          {!sidebarCollapsed && <span className="ml-2">Add workflow</span>}
        </Button>
      </div>

      {/* Main Nav */}
      <div className="p-4 border-b border-gray-700 gap-[18px]">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-4">
          {!sidebarCollapsed && "Main Menu"}
        </div>
        <nav className="flex flex-col gap-[10px]">
          {sidebarLinks.map((link) => {
            // Check if the link is active
            const isActive = pathname === link.href;
            return (
              <Button
                key={link.name}
                variant="default"
                className={cn(
                  "w-full justify-start bg-transparent aspect-[5/1] py-4 px-2",
                  isActive
                    ? "text-white border-0"
                    : "text-gray-400 hover:text-white"
                )}
                style={
                  isActive
                    ? {
                        backgroundImage: "url('/secondary_button.svg')",
                        backgroundSize: "cover",
                        backgroundPosition: "center center",
                      }
                    : {
                        backgroundImage: "none",
                      }
                }
              >
                {getIcon(link.icon)}
                {!sidebarCollapsed && <span className="ml-2">{link.name}</span>}
              </Button>
            );
          })}
        </nav>
      </div>

      {/* AI Assistant */}
      <div className="p-4">
        <Button
          disabled={true}
          className="w-full aspect-[5/1] text-white justify-start"
          style={{
            backgroundImage: "url('/aiassitant_button.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          <MessageSquare className="w-4 h-4" />
          {!sidebarCollapsed && <span className="ml-2">AI Assistant</span>}
          {!sidebarCollapsed && (
            <div className="w-2 h-2 bg-red-400 rounded-full ml-auto"></div>
          )}
        </Button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
