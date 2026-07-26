"use client"

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react"
import Image from "next/image";

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


import { Badge } from "@/components/ui/badge";
import { deleteProject } from "./add-new/action";
import { toast } from "sonner";

export type Project = {
  id: string;
  category: string;
  Title: string;
  description: string;
  imageUrl: string;
  imageKey: string;
  status: string;
};

async function handleSubmit(formData : FormData) {
 toast.promise(deleteProject(formData) , {
  loading : "deleting project...",
  success : (data) => {
    return data.msg
  },
  error : "Error"
 })
}

export const columns: ColumnDef<Project>[] = [
  {
    id: "Image",
    cell: ({ row }) => {
      const image = row.original.imageUrl
      return (
        <Image src={image} alt={"image"} width={100} height={100} className=" object-contain" />
      )
    }
  },
  {
    accessorKey: "Title",
    header: "Title"
  },
  {
    accessorKey: "status",
    header: "status",
    cell: ({ row }) => {
      return <Badge variant={"outline"}>{row.original.status}</Badge>
    }
  },
  {
    accessorKey: "category",
    header: "category"
  },
  {
    header: "actions",
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>
              <form action={handleSubmit}>
              <input type="hidden" name="projectID" id="projectID" defaultValue={row.original.id}/>
              <input type='hidden' name='imageKey' id="imageKey" defaultValue={row.original.imageKey} />
              <button>Delete</button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]