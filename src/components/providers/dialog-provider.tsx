"use client";

import React, { createContext, useContext, useState, ReactNode, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { DialogData } from "@/interfaces/client";
import { useUI } from "./ui-provider";

interface DialogContextType {
  showDialog: (data: DialogData) => void;
  hideDialog: () => void;
}

const DialogContext = createContext<DialogContextType | undefined>(undefined);

export function useDialog() {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("useDialog must be used within a DialogProvider");
  }
  return context;
}

interface DialogProviderProps {
  children: ReactNode;
}

export function DialogProvider({ children }: DialogProviderProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogData, setDialogData] = useState<DialogData>();
  const { loading } = useUI();
  const formRef = useRef<any>(null);

  const showDialog = (data: DialogData) => {
    setDialogData(data);
    setDialogOpen(true);
  };

  const hideDialog = () => {
    setDialogOpen(false);
  };

  const handleAction = async () => {
    if (dialogData?.onClick) {
      const formData = formRef.current?.getFormData?.();
      await dialogData.onClick(formData);
    }
  };

  return (
    <DialogContext.Provider value={{ showDialog, hideDialog }}>
      {children}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{dialogData?.title}</DialogTitle>
            <DialogDescription>{dialogData?.description}</DialogDescription>
          </DialogHeader>
          {dialogData?.content && (
            React.cloneElement(dialogData.content as React.ReactElement<any>, { 
              ref: formRef 
            })
          )}
          <DialogFooter className="sm:justify-start">
            <Button
              disabled={loading}
              onClick={handleAction}
              className="text-white rounded-full cursor-pointer"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Sign Message"}
            </Button>
            <Button
              variant={"outline"}
              className="rounded-full cursor-pointer"
              onClick={() => setDialogOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DialogContext.Provider>
  );
}
