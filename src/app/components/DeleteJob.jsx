
"use client";

import { useState } from "react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
    MoreHorizontal,
    Pencil,
    Trash2,
    Trash2Icon,
} from "lucide-react";
import { deleteJob } from "@/lib/actions/jobs";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Action from "./Action";

const DeleteJob = ({ job }) => {
    const router = useRouter()
   


    return (
        <>
            {/* Dropdown Menu */}
{/* <Action job={job}/> */}


            {/* Delete Confirmation Dialog */}
            

        </>
    );
};

export default DeleteJob;