'use client'
import React, { useState } from 'react';

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Pencil } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { updateJob } from '@/lib/actions/jobs';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';


const UpdateJob = ({ job, open, onOpenChange }) => {
    const router = useRouter()
    const handleUpdate = async (e,_id) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        const update = await updateJob(userData, _id)
        console.log('update done', update);
        if (update.matchedCount > 0){
            onOpenChange(false);
            router.refresh(); 
            toast.success(
                <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold">
                        Job Updated Successfully!
                    </h3>

                    <p className="text-[12px] text-gray-300">
                        Your job listing has been updated successfully on HireLoop.
                    </p>
                </div>
            );
        }
    }
    return (

        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl gap-0 overflow-hidden border border-[#303036] bg-[#111113] p-0 text-white">

                <form onSubmit={(e) => handleUpdate(e, job._id)}>
                    <DialogHeader className="space-y-2 border-b border-[#29292d] px-6 py-5">
                        {/* <div className="flex size-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
                            <Pencil className="size-5 text-indigo-400" />
                        </div> */}

                        <DialogTitle className="text-xl font-bold text-white">
                            Update Job
                        </DialogTitle>

                        <DialogDescription className="text-sm leading-6 text-gray-400">
                            Edit your job listing details and keep your information up to date.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="max-h-[65vh] space-y-5 overflow-y-auto px-6 py-5">

                        <div className="grid grid-cols-2 gap-4">

                            <div className="space-y-2">
                                <Label className="text-gray-300">Job Title</Label>
                                <Input
                                    defaultValue={job.jobTitle}
                                    name="jobTitle" placeholder="e.g. Backend Developer" className="h-11 border-[#303036] bg-[#202023] text-white" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Company Name</Label>
                                <Input
                                    defaultValue={job.company}
                                    name="company" placeholder="Company name" className="h-11 border-[#303036] bg-[#202023] text-white" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Job Category</Label>
                                <Select
                                    defaultValue={job.category}
                                    name="category">
                                    <SelectTrigger className="h-11 border-[#303036] bg-[#202023] text-white">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                                        <SelectItem value="Backend Developer">Backend Developer</SelectItem>
                                        <SelectItem value="Full Stack Developer">Full Stack Developer</SelectItem>
                                        <SelectItem value="UI/UX Designer">UI/UX Designer</SelectItem>
                                        <SelectItem value="Digital Marketer">Digital Marketer</SelectItem>
                                        <SelectItem value="Graphic Designer">Graphic Designer</SelectItem>
                                        <SelectItem value="Human Resource">Human Resource</SelectItem>
                                        <SelectItem value="Admin">Admin</SelectItem>
                                        <SelectItem value="Customer Care Executive">Customer Care Executive</SelectItem>
                                        <SelectItem value="Front Desk Executive">Front Desk Executive</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Job Type</Label>
                                <Select
                                    defaultValue={job.jobType}
                                    name="jobType">
                                    <SelectTrigger className="h-11 border-[#303036] bg-[#202023] text-white">
                                        <SelectValue placeholder="Select job type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="full-time">Full-time</SelectItem>
                                        <SelectItem value="part-time">Part-time</SelectItem>
                                        <SelectItem value="contract">Contract</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Location</Label>
                                <Input
                                    defaultValue={job.location}
                                    name="location" placeholder="e.g. Remote / Dhaka" className="h-11 border-[#303036] bg-[#202023] text-white" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Application Deadline</Label>
                                <Input
                                    defaultValue={job.deadline}
                                    type="date" name="deadline" className="h-11 border-[#303036] bg-[#202023] text-white" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Minimum Salary</Label>
                                <Input
                                    defaultValue={job.minSalary}
                                    type="number" name="minSalary" placeholder="35000" className="h-11 border-[#303036] bg-[#202023] text-white" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Maximum Salary</Label>
                                <Input
                                    defaultValue={job.maxSalary}
                                    type="number" name="maxSalary" placeholder="60000" className="h-11 border-[#303036] bg-[#202023] text-white" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Salary Frequency</Label>
                                <Select
                                    defaultValue={job.frequency}
                                    name="frequency">
                                    <SelectTrigger className="h-11 border-[#303036] bg-[#202023] text-white">
                                        <SelectValue placeholder="Select frequency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="per-month">Per Month</SelectItem>
                                        <SelectItem value="per-year">Per Year</SelectItem>
                                        <SelectItem value="per-week">Per Week</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-gray-300">Job Status</Label>
                                <Select
                                    defaultValue={job.status}
                                    name="status">
                                    <SelectTrigger className="h-11 border-[#303036] bg-[#202023] text-white">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="close">Closed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                        </div>

                        <div className="space-y-2">
                            <Label className="text-gray-300">Responsibilities</Label>
                            <Textarea
                                defaultValue={job.responsibilities}
                                name="responsibilities"
                                placeholder="Describe the job responsibilities..."
                                className="min-h-28 resize-y border-[#303036] bg-[#202023] text-white"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-gray-300">Requirements</Label>
                            <Textarea
                                defaultValue={job.requirements}
                                name="requirements"
                                placeholder="Describe the job requirements..."
                                className="min-h-28 resize-y border-[#303036] bg-[#202023] text-white"
                            />
                        </div>

                    </div>

                    <DialogFooter className="flex flex-row justify-end gap-3 border-t border-[#29292d] bg-[#18181b] px-6 py-4">
                        <DialogClose render={
                            <Button type="button" variant="outline" className="border-[#38383e] bg-[#222225] text-gray-300 hover:bg-[#303036] hover:text-white">
                                Cancel
                            </Button>
                        } />

                        <Button type="submit" className="bg-indigo-600 font-semibold text-white hover:bg-indigo-700">
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>

            </DialogContent>
        </Dialog>

    );
};

export default UpdateJob;