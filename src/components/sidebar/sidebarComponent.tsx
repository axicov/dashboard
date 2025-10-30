"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody } from "../ui/sidebar";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Bot,
  ChevronRightIcon,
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

interface SidebarLinkItemProps {
  link: any;
  idx: number;
  open: boolean;
  animate: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  pathname: string;
  expandedItems: number[];
  setExpandedItems: React.Dispatch<React.SetStateAction<number[]>>;
}

function SidebarLinkItem({ 
  link, 
  idx, 
  open, 
  animate, 
  pathname, 
  expandedItems, 
  setExpandedItems 
}: SidebarLinkItemProps) {
  const isActive = pathname === link.href;
  const isExpanded = expandedItems.includes(idx);
  const hasSublinks = link.sublinks && link.sublinks.length > 0;

  const handleMouseEnter = () => {
    if (hasSublinks && open) {
      setExpandedItems(prev => prev.includes(idx) ? prev : [...prev, idx]);
    }
  };

  const handleMouseLeave = () => {
    if (hasSublinks && open) {
      setExpandedItems(prev => prev.filter(id => id !== idx));
    }
  };

  if (!hasSublinks) {
    return (
      <Link
        href={link.href}
        className="flex items-center justify-start gap-2 w-full group/sidebar py-2 h-8"
      >
        {link.icon && getIcon(link.icon)}
        <motion.span
          animate={{
            display: animate[0]
              ? open
                ? "flex"
                : "none"
              : "inline-block",
            opacity: animate[0] ? (open ? 1 : 0) : 1,
          }}
          className={cn(
            "text-neutral-700 w-full flex justify-between font-poppins text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre !p-0 !m-0",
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
  }

  return (
    <div className="space-y-1" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <Link
        href={link.href}
        className="flex items-center justify-start gap-2 w-full group/sidebar py-2 h-8"
      >
        {link.icon && getIcon(link.icon)}
        <motion.span
          animate={{
            display: animate[0]
              ? open
                ? "flex"
                : "none"
              : "inline-block",
            opacity: animate[0] ? (open ? 1 : 0) : 1,
          }}
          className={cn(
            "text-neutral-700 w-full flex justify-between items-center text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre !p-0 !m-0",
            isActive
              ? "dark:text-white"
              : "text-white/50 dark:group-hover/sidebar:text-white"
          )}
        >
          <div className="flex items-center gap-2">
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
          </div>
          {open && (
            <motion.div 
              animate={{ rotate: isExpanded ? 90 : 0 }} 
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <ChevronRightIcon className="size-4" />
            </motion.div>
          )}
        </motion.span>
      </Link>

      <AnimatePresence>
        {isExpanded && open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="space-y-1 ml-6 overflow-hidden"
          >
            {link.sublinks?.map((sublink: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <Link
                  href={sublink.href}
                  className={cn(
                    "flex items-center gap-2 w-full py-1 text-sm rounded-md transition-colors duration-200",
                    pathname === sublink.href
                      ? "text-white"
                      : "text-white/40 hover:text-white/70"
                  )}
                >
                  {sublink.icon && getIcon(sublink.icon)}
                  <span>{sublink.name}</span>
                  {sublink.label && (
                    <Badge
                      className={cn(
                        "border-transparent",
                        getBadge(sublink.label.toLowerCase())
                      )}
                    >
                      {sublink.label}
                    </Badge>
                  )}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SidebarComponent({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const links = sidebarLinks;
  const [open, setOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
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
              <Link
                href={"https://axicov-ai.gitbook.io/axicov-docs/developer-resources/axicov-cli"}
                className="w-full h-[40px] py-2 px-3 text-white transition-all rounded-xl flex duration-200 cursor-pointer hover:shadow-lg hover:shadow-red-500/25  hover:text-[#DDDDDD] border-red-900 border-2 justify-start items-center bg-transparent"
                style={{
                  background:
                    "linear-gradient(360deg, #BC113B -57.81%, rgba(86, 8, 27, 0) 100%)",
                }}
                // onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <DiamondPlus className="w-4 h-4" />
                {open && <span className="ml-2">Add workflow</span>}
              </Link>
            </div>
            {/* Main Nav */}
            <div className="p-4 border-b">
              <div className="text-xs h-8 text-white/50 uppercase tracking-wider mb-4">
                {open && "Main Menu"}
              </div>
              <div className="flex flex-col gap-3">
                {links.map((link, idx) => (
                    <SidebarLinkItem 
                    key={idx} 
                    link={link} 
                    idx={idx}
                    open={open}
                    animate={animate}
                    pathname={pathname}
                    expandedItems={expandedItems}
                    setExpandedItems={setExpandedItems}
                  />
                ))}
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
        src={"/Large-logo.svg"}
        alt="Logo"
        width={24}
        height={24}
        className="rounded-full"
      />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xl font-light font-poppins text-white"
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
        src={"/Large-logo.svg"}
        alt="Logo"
        width={24}
        height={24}
        className="rounded-full"
      />
    </Link>
  );
};
