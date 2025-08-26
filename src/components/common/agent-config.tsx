"use client";

import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FileTerminal, FolderArchive, PlusCircle } from "lucide-react";
import { ModelType, Params } from "@/types/model";

interface AgentConfigSectionProps {
  model: ModelType;
}

export function AgentConfigSection({ model }: AgentConfigSectionProps) {
  return <></>;
}
