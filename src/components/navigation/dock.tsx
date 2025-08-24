"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Activity, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OverviewCard } from "@/components/cards/overview-card";
import { recentAgents } from "@/constants";

interface DockProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Dock({ isOpen, onClose }: DockProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 320, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="w-80 bg-gray-800 border-l border-gray-700 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-red-400" />
              <span className="text-red-400">Deployed Agents Overview</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Agent Center</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>30 days</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center space-x-2 text-sm text-gray-400 mb-3">
              <Activity className="w-4 h-4" />
              <span>Recently Deployed Agents</span>
            </div>
          </div>

          <div className="space-y-3">
            {recentAgents.map((agent, index) => (
              <OverviewCard key={agent.id} agent={agent} index={index} />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
