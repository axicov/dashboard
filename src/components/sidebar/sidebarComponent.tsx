"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "../ui/sidebar";
import {
  IconArrowLeft,
  IconBrandTabler,
  IconSettings,
  IconUserBolt,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Bot,
  DiamondPlus,
  DollarSign,
  LayoutGrid,
  MessageSquare,
  ScrollText,
  Store,
  Workflow,
} from "lucide-react";
import { Button } from "../ui/button";
import { usePathname } from "next/navigation";
import { sidebarLinks } from "@/constants";
import { Badge } from "../ui/badge";
import Link from "next/link";

const getIcon = (iconName: string) => {
  const iconMap = {
    LayoutGrid: LayoutGrid,
    Bot: Bot,
    Workflow: Workflow,
    ScrollText: ScrollText,
    Settings: DollarSign,
    Store: Store,
  };
  const IconComponent = iconMap[iconName as keyof typeof iconMap];
  return IconComponent ? <IconComponent className="w-5 h-5" /> : null;
};
const getBadge = (listLabel: string) => {
  const listLabelMap: { [key: string]: string } = {
    beta: "bg-yellow-300/20 text-yellow-300",
    "coming soon": "bg-red-500/20 text-red-500/70",
  };
  return listLabelMap[listLabel];
};

export function SidebarComponent({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const links = sidebarLinks;
  const [open, setOpen] = useState(false);
  const animate = useState(true);
  return (
    <div
      className={cn(
        "mx-auto flex w-full h-screen flex-1 flex-col overflow-hidden rounded-md md:flex-row bg-[#313131]/20"
      )}
    >
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10 font-poppins border-r">
          <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
            {open ? <Logo /> : <LogoIcon />}
            {/* Add Workflow */}
            <div className="p-2 h-26 flex border-b flex-col gap-[14px]">
              <div className="text-xs text-white/50 uppercase h-6 pt-2 tracking-wider">
                {open && "Create Agent"}
              </div>
              <Button
                className="w-full aspect-[5/1] py-4 px-2 text-white transition-all duration-200 cursor-pointer hover:shadow-lg hover:shadow-red-500/25  hover:text-[#DDDDDD] border-red-900 border-2 justify-start bg-transparent"
                // style={{
                //   backgroundImage: "url('/primary_button.svg')",
                //   backgroundSize: "cover",
                //   backgroundPosition: "center center",
                // }}

                // className="flex cursor-pointer items-center text-white border-2 border-red-900 justify-center gap-3 px-4 p-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"

                style={{
                  background:
                    "linear-gradient(360deg, #BC113B -57.81%, rgba(86, 8, 27, 0) 100%)",
                }}
                // onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <DiamondPlus className="w-4 h-4" />
                {open && <span className="ml-2">Add workflow</span>}
              </Button>
            </div>
            {/* Main Nav */}
            <div className="p-4 border-b">
              <div className="text-xs h-8 text-white/50 uppercase tracking-wider mb-4">
                {open && "Main Menu"}
              </div>
              <div className="flex flex-col gap-3">
                {links.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={idx}
                      href={link.href}
                      className="flex items-center justify-start gap-2 w-full group/sidebar py-2 h-8"
                    >
                      {getIcon(link.icon)}
                      <motion.span
                        animate={{
                          display: animate
                            ? open
                              ? "flex"
                              : "none"
                            : "inline-block",
                          opacity: animate ? (open ? 1 : 0) : 1,
                        }}
                        className={cn(
                          "text-neutral-700 w-full flex justify-between text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block !p-0 !m-0",
                          isActive
                            ? "dark:text-white"
                            : "text-white/50 dark:group-hover/sidebar:text-white"
                        )}
                      >
                        {link.name}
                        {link.label && (
                          <Badge
                            className={cn(
                              "border-transparent",
                              getBadge(link.label.toLowerCase())
                            )}
                          >
                            {link.label}
                          </Badge>
                        )}
                      </motion.span>
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="px-2 py-4">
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
                {open && <span className="ml-2">AI Assistant</span>}
                {open && (
                  <div className="w-2 h-2 bg-red-400 rounded-full ml-auto"></div>
                )}
              </Button>
            </div>
          </div>
        </SidebarBody>
      </Sidebar>
      {/* <Dashboard /> */}
      {children}
    </div>
  );
}
export const Logo = () => {
  return (
    <Link
      href="/"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm text-black h-16 border-b px-4"
    >
      <Image
        src={"/logo.svg"}
        alt="Logo"
        width={24}
        height={24}
        className="rounded-full"
      />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xl font-bold text-white"
      >
        Axicov
      </motion.span>
    </Link>
  );
};
export const LogoIcon = () => {
  return (
    <Link
      href="#"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm  h-16 border-b px-4 font-normal text-black"
    >
      <Image
        src={"/logo.svg"}
        alt="Logo"
        width={24}
        height={24}
        className="rounded-full"
      />
    </Link>
  );
};
