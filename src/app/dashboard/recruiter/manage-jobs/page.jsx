import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import {
    Users, BriefcaseBusiness
} from "lucide-react";

import { getJobs } from '@/lib/api/jobs';
import Action from '@/app/components/Action';

// const jobs = [
//     {
//         id: 1,
//         title: "Frontend Developer",
//         department: "Engineering",
//         company: "TechNova Solutions",
//         location: "Dhaka, Bangladesh",
//         type: "Full-time",
//         compensation: "৳30k - ৳50k/mo",
//         applicants: 24,
//         status: "Active",
//         deadline: "Jan 15, 2027",
//     },
//     {
//         id: 2,
//         title: "Backend Developer",
//         department: "Engineering",
//         company: "DevSphere Technologies",
//         location: "Dhaka, Bangladesh",
//         type: "Full-time",
//         compensation: "৳40k - ৳70k/mo",
//         applicants: 18,
//         status: "Active",
//         deadline: "Jan 20, 2027",
//     },
//     {
//         id: 3,
//         title: "UI/UX Designer",
//         department: "Design",
//         company: "PixelCraft Studio",
//         location: "Remote",
//         type: "Full-time",
//         compensation: "৳35k - ৳55k/mo",
//         applicants: 32,
//         status: "Active",
//         deadline: "Jan 25, 2027",
//     },
//     {
//         id: 4,
//         title: "Full Stack Developer",
//         department: "Engineering",
//         company: "CodeBridge Solutions",
//         location: "Chattogram, Bangladesh",
//         type: "Full-time",
//         compensation: "৳50k - ৳80k/mo",
//         applicants: 12,
//         status: "Pending",
//         deadline: "Jan 30, 2027",
//     },
//     {
//         id: 5,
//         title: "Digital Marketing Executive",
//         department: "Marketing",
//         company: "GrowthWave Agency",
//         location: "Remote",
//         type: "Full-time",
//         compensation: "৳25k - ৳40k/mo",
//         applicants: 15,
//         status: "Closed",
//         deadline: "Feb 05, 2027",
//     },
//     {
//         id: 6,
//         title: "Graphic Designer",
//         department: "Design",
//         company: "CreativeNest Agency",
//         location: "Sylhet, Bangladesh",
//         type: "Part-time",
//         compensation: "৳20k - ৳35k/mo",
//         applicants: 9,
//         status: "Active",
//         deadline: "Feb 10, 2027",
//     },
// ];
const ManageJobsPage = async () => {

    const allJobs = await getJobs()
    // console.log('all jobs here', allJobs);
    return (

        <section className="space-y-6 p-5">

            {/* Header */}
            <div className="flex items-center justify-between">

                <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold tracking-tight text-white">
                            Manage Jobs
                        </h1>

                        <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400">
                            {allJobs.length} Jobs
                        </span>
                    </div>

                    <p className="text-sm text-gray-400">
                        Manage, track, and organize all your posted jobs in one place.
                    </p>
                </div>

                <Link href="/dashboard/recruiter/post-job">
                    <Button className="h-11 gap-2 rounded-lg bg-indigo-600 px-5 font-medium text-white shadow-lg shadow-indigo-600/10 transition-all hover:bg-indigo-500">
                        <Plus size={18} />
                        New Job Post
                    </Button>
                </Link>

            </div>


            {/* Table Container */}
            <div className="overflow-hidden rounded-xl border border-[#29292d] bg-[#151515] shadow-xl shadow-black/10">

                {/* Table Header */}
                <div className="flex items-center justify-between border-b border-[#262626] px-5 py-5">

                    <div>
                        <h2 className="text-base font-semibold text-white">
                            All Job Listings
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Overview of your published job opportunities
                        </p>
                    </div>

                    <span className="text-xs text-gray-500">
                        Total {allJobs.length} listings
                    </span>

                </div>


                {/* Table */}
                <Table>

                    <TableHeader className="[&_th]:px-5 [&_th]:py-4">
                        <TableRow className="border-[#29292d] bg-[#0D0D0F] hover:bg-[#0D0D0F]">

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Job Title & Dept
                            </TableHead>

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Company & Location
                            </TableHead>

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Type
                            </TableHead>

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Compensation
                            </TableHead>

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Applicants
                            </TableHead>

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Status
                            </TableHead>

                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Deadline
                            </TableHead>

                            <TableHead className="text-right text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Actions
                            </TableHead>

                        </TableRow>
                    </TableHeader>


                    <TableBody>

                        {allJobs.map((job, index) => (

                            <TableRow
                                key={job._id || index}
                                className="border-[#262626] transition-colors hover:bg-[#1E1E22]"
                            >

                                {/* Job Title & Department */}
                                <TableCell className="px-5 py-4">
                                    <div className="space-y-1.5">
                                        <p className="text-sm font-semibold text-white">
                                            {job.jobTitle}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {job.category}
                                        </p>
                                    </div>
                                </TableCell>


                                {/* Company & Location */}
                                <TableCell className="px-5 py-4">
                                    <div className="space-y-1.5">
                                        <p className="text-sm font-medium text-gray-200">
                                            {job.company}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {job.location}
                                        </p>
                                    </div>
                                </TableCell>


                                {/* Job Type */}
                                <TableCell className="px-5 py-4">
                                    <span className={`whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-medium ${job.jobType === "Full-time"
                                            ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
                                            : job.jobType === "Part-time"
                                                ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                                                : job.jobType === "Contract"
                                                    ? "border-violet-500/20 bg-violet-500/10 text-violet-400"
                                                    : "border-[#333338] bg-[#202023] text-gray-300"
                                        }`}>
                                        {job.jobType}
                                    </span>
                                </TableCell>


                                {/* Compensation */}
                                <TableCell className="px-5 py-4">
                                    <div className="space-y-1">
                                        <p className="whitespace-nowrap text-sm font-semibold text-gray-200">
                                            ৳{Number(job.minSalary).toLocaleString()} - ৳{Number(job.maxSalary).toLocaleString()}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {job.frequency || "Per Month"}
                                        </p>
                                    </div>
                                </TableCell>


                                {/* Applicants */}
                                <TableCell className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex size-7 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                                            <Users size={14} />
                                        </div>

                                        <span className="text-sm font-semibold text-gray-200">
                                            {job.applicants ?? 0}
                                        </span>
                                    </div>
                                </TableCell>


                                {/* Status */}
                                <TableCell className="px-5 py-4">
                                    <Badge
                                        className={
                                            job.status === "Active"
                                                ? "border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-green-400 hover:bg-green-500/10"
                                                : job.status === "Pending"
                                                    ? "border border-yellow-500/20 bg-yellow-500/10 px-2.5 py-1 text-yellow-400 hover:bg-yellow-500/10"
                                                    : "border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-red-400 hover:bg-red-500/10"
                                        }
                                    >
                                        {job.status || "Active"}
                                    </Badge>
                                </TableCell>


                                {/* Deadline */}
                                <TableCell className="px-5 py-4">
                                    <span className="whitespace-nowrap text-sm text-gray-400">
                                        {job.deadline}
                                    </span>
                                </TableCell>


                                {/* Actions */}
                                <TableCell className="px-5 py-4 text-right">
                                    <Action job={job} />
                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>


                {/* Empty State */}
                {allJobs.length === 0 && (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">

                        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#202023] text-gray-400">
                            <BriefcaseBusiness size={25} />
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            No jobs posted yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Start by posting your first job and find the right candidates.
                        </p>

                    </div>
                )}

            </div>

        </section>

    );
};

export default ManageJobsPage;