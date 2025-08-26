import { BellRing, LayoutGrid } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import SearchComponent from "@/components/common/search-component";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-border bg-background px-6 py-4 h-16">
      <div className="flex items-center justify-between">
        {/* Logo */}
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

        {/* Search */}
        <div className="flex items-center gap-2">
          <SearchComponent />
          {/* Profile */}
          <appkit-account-button />
          {/* Notification */}
          <Button
            variant="ghost"
            size="icon"
            className="bg-[#202020] text-gray-400 hover:bg-[#313131] border h-8 w-8"
          >
            <BellRing className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
