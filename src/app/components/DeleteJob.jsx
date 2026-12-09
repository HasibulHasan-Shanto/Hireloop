"use client";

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
import { deleteJob } from "@/lib/actions/jobs";

import { Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const DeleteJob = ({ job, open, onOpenChange }) => {
    const router = useRouter()
    const handleDelete = async (_id) => {
        const result = await deleteJob(_id)
        console.log('delete done', result);
        if (result.deletedCount > 0) {
            // router.push('/dashboard/recruiter/manage-jobs')
            router.refresh()
            toast.success(
                <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold">
                        Job Deleted Successfully!
                    </h3>

                    <p className="text-[12px] text-gray-300">
                        The job has been successfully removed from your HireLoop listings.
                    </p>
                </div>
            );
        }

    }
    return (
        <>
            <AlertDialog
                open={open}
                onOpenChange={onOpenChange}
            >

                <AlertDialogContent className="max-w-md overflow-hidden border border-[#303036] bg-[#111113] p-0 shadow-2xl shadow-black/50">

                    <div className="flex flex-col items-center p-7">

                        <AlertDialogHeader className="flex w-full flex-col items-center space-y-4 text-center">

                            {/* Icon */}
                            <AlertDialogMedia className="flex size-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-400 m-auto">
                                <Trash2Icon className="" size={24} />
                            </AlertDialogMedia>

                            {/* Title & Description */}
                            <div className="flex flex-col items-center space-y-2 text-center">

                                <AlertDialogTitle className="text-xl font-bold tracking-tight text-white">
                                    Delete this job?
                                </AlertDialogTitle>

                                <AlertDialogDescription className="text-center text-sm leading-6 text-gray-400">
                                    Are you sure you want to permanently delete
                                    <span className="font-semibold text-gray-200">
                                        {` "${job?.jobTitle}" `}
                                    </span>
                                    from your job listings? This action cannot be undone.
                                </AlertDialogDescription>

                            </div>

                        </AlertDialogHeader>

                        {/* Warning */}
                        <div className="mt-5 flex w-full flex-col items-center gap-2 rounded-xl border border-red-500/15 bg-red-500/6 p-4 text-center">

                            <Trash2Icon size={18} className="text-red-400" />

                            <p className="text-xs leading-5 text-red-300/80">
                                Deleting this job will permanently remove it from your published job listings.
                            </p>

                        </div>

                    </div>

                    {/* Footer */}
                    <AlertDialogFooter className="gap-3 border-t border-[#29292d] bg-[#18181b]">

                        <AlertDialogCancel className="mt-0 h-10 min-w-28 border-[#38383e] bg-[#222225] px-5 text-sm font-medium text-gray-300 hover:bg-[#303036] hover:text-white m-auto mb-3">
                            Cancel
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={() => handleDelete(job._id)}
                            type="button"
                            className="h-10 min-w-28 gap-2 bg-red-600 px-5 text-sm font-semibold text-white shadow-lg shadow-red-600/10 hover:bg-red-700 m-auto mb-3"
                        >
                            <Trash2Icon size={15} />
                            Delete Job
                        </AlertDialogAction>

                    </AlertDialogFooter>

                </AlertDialogContent>

            </AlertDialog>
        </>
    );
};

export default DeleteJob;