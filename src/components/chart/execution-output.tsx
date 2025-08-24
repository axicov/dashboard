"use client";

import React, { useState } from "react";
import { Card } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { FileQuestionMark } from "lucide-react";
import { ModelType } from "@/types/model";

interface ExecutionOutputSectionProps {
  model: ModelType;
}

export function ExecutionOutputSection({ model }: ExecutionOutputSectionProps) {
  const [executionContent, setexecutionContent] = useState(
    model.ready 
      ? `Execution ready for ${model.name}\nTotal runs: ${model.runs}\nPort: ${model.port}\nCost per execution: $${model.costPerExecution}`
      : `${model.name} is not ready for execution`
  );
  const [logContent, setlogContent] = useState(
    `[${new Date().toISOString()}] Model: ${model.name} (ID: ${model.id})
[${new Date().toISOString()}] Creator: ${model.creator}
[${new Date().toISOString()}] Status: ${model.ready ? 'Ready' : 'Not Ready'}
[${new Date().toISOString()}] Snapshot ID: ${model.snapshotId}
[${new Date().toISOString()}] Storage ID: ${model.r2Id}
[${new Date().toISOString()}] Environment Variables: ${Object.keys(model.environmentVars).length} configured
[${new Date().toISOString()}] Parameters: ${Object.keys(model.params).length} available`
  );

  return (
    <Card className="p-4 flex-1 bg-card gap-4">
      <div className="text-lg font-semibold">Execution Output</div>
      {/* Output section */}
      <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border h-96 relative">
        <Textarea
          value={executionContent}
          onChange={(e) => setexecutionContent(e.target.value)}
          className="h-full resize-none !bg-transparent border-none focus:ring-0 focus:outline-none"
        />
        {!executionContent && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <FileQuestionMark size={48} className="text-gray-500" />
          </div>
        )}
      </section>
      {/* Logs */}
      <div className="text-lg font-semibold">Debug Logs</div>
      <section className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border h-96 relative">
        <Textarea
          value={logContent}
          onChange={(e) => setlogContent(e.target.value)}
          className="h-full resize-none !bg-transparent border-none focus:ring-0 focus:outline-none"
        />
        {!logContent && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <FileQuestionMark size={48} className="text-gray-500" />
          </div>
        )}
      </section>
    </Card>
  );
}
