import * as React from "react"
import { cn } from "@/lib/utils"

interface WrapperCardProps {
  children: React.ReactNode
  className?: string
}

interface WrapperCardHeaderProps {
  children: React.ReactNode
  className?: string
}

interface WrapperCardBodyProps {
  children: React.ReactNode
  className?: string
}

function WrapperCard({ children, className }: WrapperCardProps) {
  return (
    <div className={cn("rounded-xl border", className)}>
      {children}
    </div>
  )
}

function WrapperCardHeader({ children, className }: WrapperCardHeaderProps) {
  return (
    <div className={cn("bg-[#29292961] rounded-tl-xl rounded-tr-xl", className)}>
      {children}
    </div>
  )
}

function WrapperCardBody({ children, className }: WrapperCardBodyProps) {
  return (
    <div className={cn("rounded-bl-xl rounded-br-xl", className)}>
      {children}
    </div>
  )
}

export { WrapperCard, WrapperCardHeader, WrapperCardBody }
