
'use client'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2, Trash2Icon } from 'lucide-react';
import { useState } from "react";
import UpdateJob from "./UpdateJob";
import DeleteJob from "./DeleteJob";
const Action = ({ job }) => {

    const [openDelete, setOpenDelete] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
 
    return (
        <>
            <DropdownMenu>

                <DropdownMenuTrigger className="inline-flex size-9 items-center justify-center rounded-lg text-gray-400 outline-none transition-colors hover:bg-[#303036] hover:text-white">
                    <MoreHorizontal size={19} />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    className="w-44 border-[#29292d] bg-[#202023] p-1.5 text-white shadow-xl"
                >

                    <DropdownMenuItem
                        onClick={() => setOpenEdit(true)}
                        className="cursor-pointer text-gray-300 focus:bg-indigo-500/10 focus:text-indigo-400"
                    >
                        <Pencil size={15} />
                        Edit Job
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => setOpenDelete(true)}
                        className="cursor-pointer gap-2 text-red-400 focus:bg-red-500/10 focus:text-red-400"
                    >
                        <Trash2 size={15} />
                        Delete Job
                    </DropdownMenuItem>

                </DropdownMenuContent>

            </DropdownMenu>
            <UpdateJob
                job={job}
                open={openEdit}
                onOpenChange={setOpenEdit}
            />
            <DeleteJob
                job={job}
                open={openDelete}
                onOpenChange={setOpenDelete}
            />
        </>
    );
};

export default Action;
