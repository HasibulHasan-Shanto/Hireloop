'use client'
import React from 'react';
import { Banknote, Bookmark, BriefcaseBusiness, Clock3 } from 'lucide-react';
import { useRouter } from 'next/navigation';
const JobCard = ({ job }) => {
    const router = useRouter()
    const handleDetails = (_id) => {
        router.push(`/browse-jobs/${_id}`)
    }
    return (
        <div
            onClick={() => handleDetails(job._id)}
            className="rounded-xl border border-[#29292d] bg-[#141416] p-5 transition-all duration-300 hover:border-indigo-500/30 hover:bg-[#17171b]"
        >

            <div className="flex items-start justify-between">

                <div className="flex items-start gap-4">

                    {/* Company Icon */}
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#303036] bg-[#222226] text-indigo-400">
                        <BriefcaseBusiness size={21} />
                    </div>

                    {/* Job Details */}
                    <div className="space-y-1.5">

                        <h3 className="text-[15px] font-semibold text-gray-100 transition-colors hover:text-indigo-400">
                            {job.jobTitle}
                        </h3>

                        <p className="text-xs text-gray-500">
                            {job.company}
                            <span className="mx-1.5 text-gray-600">•</span>
                            {job.location}
                        </p>

                        {/* Job Information */}
                        <div className="flex items-center gap-2 pt-3">

                            <span className="flex items-center gap-1.5 rounded-md border border-[#303036] bg-[#1c1c20] px-2.5 py-1 text-[11px] font-medium text-gray-300">
                                <Banknote size={13} className="text-gray-400" />
                                {job.minSalary} - {job.maxSalary}
                            </span>

                            <span className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium ${job.jobType === "Full-time"
                                ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
                                : job.jobType === "Part-time"
                                    ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                                    : "border-violet-500/20 bg-violet-500/10 text-violet-400"
                                }`}>
                                <Clock3 size={12} />
                                {job.jobType}
                            </span>

                        </div>

                    </div>

                </div>

                {/* Bookmark */}
                <button
                    type="button"
                    className="rounded-md p-1.5 text-gray-500 transition-colors hover:bg-indigo-500/10 hover:text-indigo-400"
                >
                    <Bookmark size={18} />
                </button>

            </div>

        </div>
    );
};

export default JobCard;