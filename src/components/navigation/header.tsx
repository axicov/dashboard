"use client";

import { Bot, DollarSign, LayoutGrid, ScrollText, Store, Workflow } from "lucide-react";
import SearchComponent from "@/components/common/search-component";
import Link from "next/link";
import { sidebarLinks, pageMapper } from "@/constants";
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
    } // by default null

    if (!showPageTitle) return null;

    // Breadcrumbs of Navigation in header
    // Start with the main page extraction
    const pageList = path.split('/').filter(Boolean); // Remove empty strings
    // for /dev/api we get ['dev','api']
    console.log(pageList);
    
    // Page Name retriever
    let pageNames = [];
    
    if (pageList.length === 0) {
      // Root path "/"
      pageNames.push(pageMapper['/']);
    } else {
      // Build progressive paths and get their names
      let currentPath = '';
      pageList.forEach((page, idx) => {
        currentPath += `/${page}`;
        const pageInfo = pageMapper[currentPath as keyof typeof pageMapper];
        if (pageInfo) {
          pageNames.push(pageInfo);
        }
      });
    }

    // Find the base page icon from sidebar links
    let baseIcon = null;
    const basePath = pageNames.length > 0 ? pageNames[0][1] : '/';
    const baseLink = sidebarLinks.find(link => {
      if (link.href === '/' && basePath === '/') return true;
      if (link.href !== '/' && basePath.startsWith(link.href)) return true;
      return false;
    });
    
    if (baseLink) {
      baseIcon = getIcon(baseLink.icon);
    }

    // Build breadcrumb elements
    const breadcrumbElements = [];
    
    // Add base icon
    if (baseIcon) {
      breadcrumbElements.push(
        <div key="base-icon" className="flex items-center">
          {baseIcon}
        </div>
      );
    }

    // Add page names with separators
    pageNames.forEach(([pageName, pageUrl], index) => {
      const isLast = index === pageNames.length - 1;
      
      // Add page name
      if (isLast) {
        // Last item - no link
        breadcrumbElements.push(
          <span key={`page-${index}`} className="text-lg">
            {pageName}
          </span>
        );
      } else {
        // Not last item - add as link
        breadcrumbElements.push(
          <Link 
            key={`page-${index}`} 
            href={pageUrl}
            className="font-white text-lg hover:text-gray-300 transition-colors"
          >
            {pageName}
          </Link>
        );
      }
      
      // Add separator after each item except the last
      if (!isLast) {
        breadcrumbElements.push(
          <span key={`separator-${index}`}>
            {" > "}
          </span>
        );
      }
    });

    return (
      <div className="flex items-center gap-4 font-poppins">
        {breadcrumbElements}
      </div>
    );
  };

  const renderCustomRightSection = () => {
    if (rightSection) {
      return <div className="flex items-center gap-2">{rightSection}</div>;
    }
  };

  return (
    <header className={`w-full border-border bg-background px-6 py-4 h-16 ${className}`}>
      <div className="flex items-center justify-between">
        <div>{renderPageTitle()}</div>
        <div className="flex gap-2">
          {showSearch && <SearchComponent />}
          {rightSection && renderCustomRightSection()}
          {showAccountButton && <appkit-account-button />}
        </div>
      </div>
    </header>
  );
}
