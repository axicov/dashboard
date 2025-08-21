"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { ClassNameValue } from "tailwind-merge";
import { Button } from "@/components/ui/button";

const CtaButton = ({
  onClick,
  children,
  className,
  disabled,
}: {
  onClick: () => any;
  children: React.ReactNode;
  className?: ClassNameValue;
  disabled?: boolean;
}) => {
  return (
    <Button
      style={{
        background:
          "linear-gradient(360deg, #BC113B 0%, rgba(155, 23, 55, 0.75) 76.41%, rgba(86, 8, 27, 0.95) 100%)",
      }}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        `w-full rounded-full p-8 flex items-center justify-center border font-semibold text-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 text-white`,
        className as string
      )}
    >
      {children}
    </Button>
  );
};

export default CtaButton;
