"use client";

import React, { useState } from "react";
import { ApiKeyFetchDataResponse } from "@/interfaces/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { Copy, Trash2, Check } from "lucide-react";
import { DialogData } from "@/interfaces/client";

const ApiTable = ({
  data,
  deleteApiKey,
  setDialogData,
  loading,
  setDialogOpen,
}: {
  data: ApiKeyFetchDataResponse[];
  deleteApiKey: (id: number) => Promise<void>;
  setDialogData: React.Dispatch<React.SetStateAction<DialogData | undefined>>;
  loading: boolean;
  setDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  return (
    <div className="mb-4 border rounded-2xl overflow-hidden backdrop-blur-xs relative">
      {data.length > 0 ? (
        <Table className="bg-table/60">
          <TableHeader>
            <TableRow className="bg-table-head">
              <TableHead className="w-[100px]">
                <div className="px-2"></div>
              </TableHead>
              <TableHead>Key</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">
                <p className="px-4">Action</p>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((data, idx) => (
              <TableRow key={data.id}>
                <TableCell className="font-medium text-center">
                  <div className="p-2 flex flex-col">{idx + 1}</div>
                </TableCell>

                <TableCell>
                  <span className="font-mono text-sm">
                    {data.key
                      ? `${data.key.toString().slice(0, 8)}${".".repeat(
                          17
                        )}${data.key.toString().slice(-5)}`
                      : ""}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="text-white/90 font-medium text-sm">
                    {new Date(data.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="text-white/60 text-sm font-poppins">
                    {new Date(data.createdAt).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </span>
                </TableCell>

                <TableCell className="text-right">
                  <div className="px-4 flex w-full items-center gap-4 justify-end">
                    <Button
                      variant={"outline"}
                      className="group cursor-pointer"
                      onClick={() => {
                        if (data.key) {
                          navigator.clipboard.writeText(data.key.toString());
                          setCopiedKey(data.key.toString());
                          setTimeout(() => setCopiedKey(null), 2000);
                        }
                      }}
                    >
                      {copiedKey === data.key?.toString() ? (
                        <Check size={16} className="text-green-400" />
                      ) : (
                        <Copy
                          size={16}
                          className="text-gray-400 group-hover:text-red-400"
                        />
                      )}
                    </Button>
                    <Button
                      onClick={() => {
                        setDialogData({
                          title: "Delete Api Key",
                          description:
                            "This will require a signature, after signing the message your api key will be deleted",
                          loading,
                          onClick: () => deleteApiKey(data.id),
                        });
                        setDialogOpen(true);
                      }}
                      className="rounded-md group bg-primary cursor-pointer text-white"
                    >
                      <Trash2
                        size={16}
                        className=" group-hover:text-white/40"
                      />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="w-full bg-table p-4">
          <p>Create an api key to get started</p>
        </div>
      )}
    </div>
  );
};

export default ApiTable;
