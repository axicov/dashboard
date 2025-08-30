"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Cloud, FlameIcon, FolderEdit } from "lucide-react";
import { Button } from "../ui/button";
import { SingleWorkflowData } from "@/interfaces/client";
import { Input } from "../ui/input";
import { useDialog } from "../providers/dialog-provider";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { useState, forwardRef, useImperativeHandle } from "react";
import { useRouter } from "next/navigation";

// Date formatting utility functions
const formatDateOnly = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const getTimeAgo = (dateString: string): string => {
  const now = new Date();
  const updatedDate = new Date(dateString);
  const diffInMilliseconds = now.getTime() - updatedDate.getTime();
  
  const seconds = Math.floor(diffInMilliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years >= 1) {
    return `${years} ${years === 1 ? 'year' : 'years'}`;
  } else if (months >= 2) {
    return `${months} ${months === 1 ? 'month' : 'months'}`;
  } else if (days >= 2) {
    return `${days} ${days === 1 ? 'day' : 'days'}`;
  } else if (hours >= 2) {
    return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  } else if (minutes >= 2) {
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
  } else {
    return `${seconds <= 0 ? 1 : seconds} ${seconds === 1 ? 'second' : 'seconds'}`;
  }
};

interface WorkflowValues {
  name: string;
  description: string;
}

function ModelTable({
  workflowData,
  editWorkflow,
}: {
  workflowData: SingleWorkflowData[];
  editWorkflow: (
    id: string,
    title: string,
    description: string
  ) => Promise<void>;
}) {
  const { showDialog, hideDialog } = useDialog();
  const router = useRouter();

  const getStatusColor = (status: boolean) => {
    switch (status) {
      case true:
        return "bg-green-800/30 text-teal-400";
      default:
        return "bg-yellow-600/30 text-amber-400";
    }
  };

  console.log(workflowData);

  return (
    <div className="mb-4 border rounded-2xl overflow-hidden backdrop-blur-3xl relative bg-table/70">
      {/* <div className="absolute inset-0 bg-gradient-to-b w-40 rounded-full aspect-[1/2] from-[#FD356EA0] to-[#BC113BA0] -z-10 top-6/12 left-6/12 -translate-x-6/12 -translate-y-6/12 blur-3xl" /> */}
      <Table onClick={() => console.log(workflowData)}>
        <TableHeader>
          <TableRow className="bg-table-head">
            <TableHead className="w-[30vw] text-white/60">
              <div className="px-2">Model Info</div>
            </TableHead>

            <TableHead className=" text-white/60">Deployments</TableHead>
            <TableHead className=" text-white/60">Created At</TableHead>
            <TableHead className=" text-white/60">Updated At</TableHead>
            <TableHead className="text-white/60">Status</TableHead>
            <TableHead className="text-right">
              <p className="mr-4 text-white/60">Actions</p>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {workflowData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-12">
                <div className="flex flex-col items-center gap-4 py-6">
                  <p className="text-white/60 text-lg">
                    Start deploying a workflow after creating an API key
                  </p>
                  <Button
                    onClick={() => router.push("/dev/api")}
                    className="bg-[#bc113b] hover:bg-[#b9103a] text-white"
                  >
                    Go to API Settings
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            workflowData.map((data) => (
              <TableRow key={data.id}>
                <TableCell className="font-medium w-80">
                  <div className="p-2 flex flex-col max-w-full">
                    <p className="text-lg font-semibold text-white truncate">
                      {data.name}
                    </p>
                    <p className="text-sm text-white/60 font-light break-words whitespace-normal mr-16">
                      {data.description}
                    </p>
                  </div>
                </TableCell>
                <TableCell>{data.deployments}</TableCell>
                <TableCell>{formatDateOnly(data.createdAt)}</TableCell>
                <TableCell>{getTimeAgo(data.updatedAt)} ago</TableCell>
                <TableCell>
                  <div className="w-full flex">
                    <div
                      className={`text-sm inline-flex mr-4 rounded-lg justify-center items-center gap-1 p-1 px-2 font-medium capitalize ${getStatusColor(
                        data.ready
                      )}`}
                    >
                      {data.ready ? (
                        <Cloud className="h-4 w-4" />
                      ) : (
                        <FlameIcon className="h-4 w-4" />
                      )}
                      <p className="text-md">
                        {!data.ready ? "In Review" : "Active"}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="w-full flex justify-end">
                    <Button
                      onClick={() =>
                        showDialog({
                          title: "Edit Workflow",
                          description:
                            "Edit any of the fields for your workflow and then sign a message to confirm",
                          onClick: async (formData: WorkflowValues) => {
                            if (
                              formData.name === data.name &&
                              formData.description === data.description
                            ) {
                              hideDialog();
                            } else {
                              await editWorkflow(
                                data.id.toString(),
                                formData.name,
                                formData.description
                              );
                            }
                          },
                          content: (
                            <DialogForm
                              initialData={{
                                name: data.name,
                                description: data.description,
                              }}
                            />
                          ),
                        })
                      }
                      className="text-blue-200 bg-transparent cursor-pointer mr-4"
                    >
                      <FolderEdit size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

const DialogForm = forwardRef<
  { getFormData: () => WorkflowValues },
  { initialData: WorkflowValues }
>(({ initialData }, ref) => {
  const [formData, setFormData] = useState<WorkflowValues>(initialData);

  useImperativeHandle(ref, () => ({
    getFormData: () => formData,
  }));

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-3 mb-3">
        <Label>Title</Label>
        <Input
          value={formData.name}
          placeholder="Title"
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      </div>
      <div className="grid gap-3">
        <Label>Description</Label>
        <Textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, description: e.target.value }))
          }
        />
      </div>
    </form>
  );
});

DialogForm.displayName = "DialogForm";

export default ModelTable;
