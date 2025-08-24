"use client"

import { motion } from "framer-motion"
import { ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"

interface Agent {
  id: number
  name: string
  status: string
  lastUpdate: string
  type: string
  color: string
}

interface OverviewCardProps {
  agent: Agent
  index: number
}

export function OverviewCard({ agent, index }: OverviewCardProps) {
  const getStatusColor = (status: string) => {
    if (status === "Running") return "text-green-400"
    if (status === "Error") return "text-red-400"
    return "text-yellow-400"
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
    >
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 bg-${agent.color}-500 rounded-full flex items-center justify-center`}>
          <div className="w-4 h-4 bg-white rounded-sm"></div>
        </div>
        <div>
          <div className="text-sm font-medium text-white">{agent.name}</div>
          <div className="text-xs text-gray-400">
            Status: <span className={getStatusColor(agent.status)}>{agent.status}</span>
          </div>
          <div className="text-xs text-gray-500">Last update: {agent.lastUpdate}</div>
        </div>
      </div>
      <Button variant="ghost" size="icon" className="text-gray-400">
        <ChevronRight className="w-4 h-4" />
      </Button>
    </motion.div>
  )
}
