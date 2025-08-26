"use client";

import { BellRing, Bot, DollarSign, LayoutGrid, ScrollText, Store, Workflow } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import SearchComponent from "@/components/common/search-component";
import Link from "next/link";
import { sidebarLinks } from "@/constants";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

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

interface HeaderProps {
  showPageTitle?: boolean;
  showSearch?: boolean;
  showAccountButton?: boolean;
  rightSection?: ReactNode;
  customTitle?: string;
  customIcon?: ReactNode;
  className?: string;
}

export function Header({
  showPageTitle = true,
  showSearch = true,
  showAccountButton = true,
  rightSection,
  customTitle,
  customIcon,
  className = "",
}: HeaderProps) {
  const path = usePathname();
  
  const renderPageTitle = () => {
    if (customTitle || customIcon) {
      return (
        <div className="flex items-center gap-4">
          {customIcon}
          {customTitle && <span className="text-lg font-medium">{customTitle}</span>}
        </div>
      );
    }

    if (!showPageTitle) return null;

    return sidebarLinks.map((link, idx) => {
      const active = path === link.href;
      return (
        <div key={idx}>
          {active && (
            <div className="flex items-center gap-4 font-poppins">
              {getIcon(link.icon)}
              <span className="text-lg font-medium">{link.name}</span>
            </div>
          )}
        </div>
      );
    });
  };

  const renderCustomRightSection = () => {
    if (rightSection) {
      return <div className="flex items-center gap-2">{rightSection}</div>;
    }
  };

  return (
    <header className={`w-full border-border bg-background px-6 py-4 h-16 ${className}`}>
      <div className="flex items-center justify-between">
        {renderPageTitle()}
        <div className="flex gap-2">
          {showSearch && <SearchComponent />}
          {rightSection && renderCustomRightSection()}
          {showAccountButton && <appkit-account-button />}
        </div>
      </div>
    </header>
  );
}
