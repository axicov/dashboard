import { cn } from "@/lib/utils";
import React from "react";

const HoverCard = ({ className, delayTimer, style, ...props }: any) => {
  return (
    <div
      className={cn(
        "absolute bg-linear-to-b from-red-900/30 to-[#2F181A50]  backdrop-blur-md rounded-3xl border border-white/50 font-mono animate-float",
        className
      )}
      style={{
        animationDelay: `${delayTimer * 1000 || 0}ms`,
        ...style,
      }}
    >
      {props.children}
    </div>
  );
};

export default HoverCard;
