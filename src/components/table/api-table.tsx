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
import { Copy, Trash2, Check, KeyRound } from "lucide-react";
import { useDialog } from "@/components/providers/dialog-provider";

const ApiTable = ({
  data,
  deleteApiKey,
}: {
  data: ApiKeyFetchDataResponse[];
  deleteApiKey: (id: number) => Promise<void>;
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { showDialog } = useDialog();

  return (
    <div className="mb-4 border rounded-2xl overflow-hidden backdrop-blur-xs relative">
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
          {data.length === 0 ? (
          <TableBody>
            <TableRow>
              <TableCell colSpan={5} className="text-center py-12">
                <div className="flex flex-col items-center gap-4 py-6">
                  <p className="text-white/60 text-lg">
                    Start deploying a workflow after creating an API key
                  </p>
                  <Button
                    className="flex cursor-pointer items-center text-white border-2 border-red-900 justify-center gap-3 px-4 p-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
                    // onClick={() => {
                    //   showDialog({
                    //     title: "Create an Api Key",
                    //     description:
                    //       "You are going to create an api key for which you'll have to sign a message",
                    //     onClick: () => createApiKey(),
                    //   });
                    // }}
                    style={{
                      background:
                        "linear-gradient(360deg, #BC113B -57.81%, rgba(86, 8, 27, 0) 100%)",
                    }}
                  >
                    <KeyRound className="text-white h-4 aspect-square" />
                    <p>Create Api Key</p>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
          ) : (
          <TableBody>
            {data.map((apiKey , idx : number) => (
              <TableRow key={apiKey.id}>
                <TableCell className="font-medium text-center">
                  <div className="p-2 flex flex-col">{idx + 1}</div>
                </TableCell>

                <TableCell>
                  <span className="font-mono text-sm">
                    {apiKey.key
                      ? `${apiKey.key.slice(0, 8)}${".".repeat(
                          17
                        )}${apiKey.key.slice(-5)}`
                      : ""}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="text-white/90 font-medium text-sm">
                    {new Date(apiKey.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="text-white/60 text-sm font-poppins">
                    {new Date(apiKey.createdAt).toLocaleTimeString("en-US", {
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
                        if (apiKey.key) {
                          navigator.clipboard.writeText(apiKey.key);
                          setCopiedKey(apiKey.key);
                          setTimeout(() => setCopiedKey(null), 2000);
                        }
                      }}
                    >
                      {copiedKey === apiKey.key ? (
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
                        showDialog({
                          title: "Delete Api Key",
                          description:
                            "This will require a signature, after signing the message your api key will be deleted",
                          onClick: () => deleteApiKey(apiKey.id),
                        });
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
          )}
        </Table>
    </div>
  );
};

export default ApiTable;
