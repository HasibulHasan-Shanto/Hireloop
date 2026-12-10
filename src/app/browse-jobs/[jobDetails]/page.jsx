
import { getSingleJobs } from '@/lib/api/jobs';
import React from 'react';
import {
    Bookmark,
    BriefcaseBusiness,
    MapPin,
    Clock3,
    Wallet,
    Building2,
    ExternalLink,
    ChartNoAxesColumnIncreasing,
} from 'lucide-react';

const formatSalary = (salary) => {
    if (!salary) return '—';
    return Number(salary).toLocaleString('en-US');
};

const formatList = (value) => {
    if (Array.isArray(value)) return value;

    if (typeof value === 'string') {
        return value
            .split(/\r?\n/)
            .map((item) => item.replace(/^\s*\d+[\.\)]\s*/, '').trim())
            .filter(Boolean);
    }

    return [];
};

const JobDetailsPage = async ({ params }) => {
    const { jobDetails } = await params;
    const job = await getSingleJobs(jobDetails);

    if (!job) {
        return (
            <div className="mx-auto mt-30 max-w-7xl p-5 text-center text-gray-400">
                Job not found!
            </div>
        );
    }

    const responsibilities = formatList(job.responsibilities);
    const requirements = formatList(job.requirements);

    return (
        <div className="min-h-screen bg-[#09090b] px-5 pb-16 pt-28">

            <div className="mx-auto max-w-6xl">

                {/* Job Header */}
                <div className="mb-4 flex flex-col justify-between gap-5 rounded-xl border border-[#29292d] bg-[#141416] p-5 sm:flex-row sm:items-center">

                    <div className="flex items-center gap-4">

                        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#29292d] bg-[#1c1c20]">
                            <BriefcaseBusiness size={22} className="text-indigo-400" />
                        </div>

                        <div>
                            <h1 className="text-lg font-semibold text-gray-100">
                                {job.jobTitle}
                            </h1>

                            <p className="mt-1 text-sm text-gray-400">
                                {job.company}
                            </p>
                        </div>

                    </div>

                    <div className="flex items-center gap-3">

                        <div className="flex size-10 items-center justify-center rounded-lg border border-[#29292d] bg-[#1c1c20] text-gray-300">
                            <Bookmark size={17} />
                        </div>

                        {job.applyUrl ? (
                            <a
                                href={job.applyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#18181b] transition-colors hover:bg-gray-200"
                            >
                                Apply Now
                            </a>
                        ) : (
                            <span className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#18181b]">
                                Apply Now
                            </span>
                        )}

                    </div>

                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[2fr_0.95fr]">

                    <div>

                        {/* Job Information */}
                        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">

                            <div className="rounded-xl border border-[#29292d] bg-[#141416] p-4">
                                <Wallet size={17} className="mb-3 text-gray-400" />
                                <p className="text-[10px] uppercase tracking-wide text-gray-500">
                                    Salary Range
                                </p>
                                <p className="mt-1 text-xs font-semibold text-gray-200">
                                    {job.currency || '$'}{formatSalary(job.minSalary)} - {job.currency || '$'}{formatSalary(job.maxSalary)}
                                </p>
                                <p className="mt-1 text-[10px] text-gray-500">
                                    {job.frequency}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#29292d] bg-[#141416] p-4">
                                <MapPin size={17} className="mb-3 text-gray-400" />
                                <p className="text-[10px] uppercase tracking-wide text-gray-500">
                                    Location
                                </p>
                                <p className="mt-1 text-xs font-semibold text-gray-200">
                                    {job.location || 'Not specified'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#29292d] bg-[#141416] p-4">
                                <Clock3 size={17} className="mb-3 text-gray-400" />
                                <p className="text-[10px] uppercase tracking-wide text-gray-500">
                                    Job Type
                                </p>
                                <p className="mt-1 text-xs font-semibold text-gray-200">
                                    {job.jobType || 'Not specified'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#29292d] bg-[#141416] p-4">
                                <ChartNoAxesColumnIncreasing size={17} className="mb-3 text-gray-400" />
                                <p className="text-[10px] uppercase tracking-wide text-gray-500">
                                    Experience
                                </p>
                                <p className="mt-1 text-xs font-semibold text-gray-200">
                                    {job.experience || 'Not specified'}
                                </p>
                            </div>

                        </div>

                        {/* Job Description */}
                        <div className="rounded-xl border border-[#29292d] bg-[#141416] p-5">

                            {job.description && (
                                <div className="border-b border-[#29292d] pb-5">
                                    <h2 className="mb-4 text-base font-semibold text-gray-100">
                                        Job Description
                                    </h2>

                                    <p className="whitespace-pre-line text-xs leading-6 text-gray-400">
                                        {job.description}
                                    </p>
                                </div>
                            )}

                            {/* Responsibilities */}
                            <div className="border-b border-[#29292d] py-5">
                                <h2 className="mb-4 text-base font-semibold text-gray-100">
                                    Responsibilities
                                </h2>

                                <ul className="space-y-3">
                                    {responsibilities.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex gap-3 text-xs leading-5 text-gray-400"
                                        >
                                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gray-300" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Requirements */}
                            <div className="border-b border-[#29292d] py-5">
                                <h2 className="mb-4 text-base font-semibold text-gray-100">
                                    Requirements
                                </h2>

                                <ul className="space-y-3">
                                    {requirements.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex gap-3 text-xs leading-5 text-gray-400"
                                        >
                                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gray-300" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Benefits */}
                            {job.benefits && (
                                <div className="pt-5">
                                    <h2 className="mb-4 text-base font-semibold text-gray-100">
                                        Benefits
                                    </h2>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        {formatList(job.benefits).map((benefit, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-3 text-xs text-gray-300"
                                            >
                                                <div className="flex size-8 items-center justify-center rounded-full bg-[#29292d] text-indigo-400">
                                                    <BriefcaseBusiness size={15} />
                                                </div>
                                                {benefit}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>

                    </div>

                    {/* Company Overview */}
                    <div className="rounded-xl border border-[#29292d] bg-[#141416] p-4">

                        <h2 className="mb-4 text-base font-semibold text-gray-100">
                            Company Overview
                        </h2>

                        <div className="mb-5 flex h-36 items-center justify-center overflow-hidden rounded-lg bg-[#1c1c20]">
                            {job.companyImage ? (
                                <img
                                    src={job.companyImage}
                                    alt={job.company}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-2 text-gray-500">
                                    <Building2 size={42} strokeWidth={1.2} />
                                    <span className="text-xs">{job.company}</span>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">

                            <div className="flex items-center justify-between gap-3 border-b border-[#29292d] pb-4">
                                <span className="text-[10px] uppercase text-gray-500">
                                    Size
                                </span>

                                <span className="text-right text-xs text-gray-300">
                                    {job.companySize || 'Not specified'}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 border-b border-[#29292d] pb-4">
                                <span className="text-[10px] uppercase text-gray-500">
                                    Industry
                                </span>

                                <span className="text-right text-xs text-gray-300">
                                    {job.industry || job.category || 'Not specified'}
                                </span>
                            </div>

                            {job.website && (
                                <a
                                    href={job.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-lg border border-[#29292d] bg-[#1c1c20] py-3 text-xs font-medium text-gray-200 transition-colors hover:border-indigo-500/50 hover:text-indigo-400"
                                >
                                    Visit Website
                                    <ExternalLink size={13} />
                                </a>
                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default JobDetailsPage;
