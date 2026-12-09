import React from 'react';
import {
    FileText,
    Users,
    Zap,
    CircleCheck
} from 'lucide-react';
import { getJobs } from '@/lib/api/jobs';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

const RecruiterDashboardPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers() // you need to pass the headers object.
    })
    const user = session?.user.name
    console.log('dashboard user', user);
    const allJobs = await getJobs()
    const activeJobs = allJobs.filter(active => active.status === "Active")
    const closeJobs = allJobs.filter(active => active.status === "Close")
    return (
        <div className="space-y-6 p-5   ">

            <div className="relative mb-7 overflow-hidden rounded-2xl border border-[#29292d] bg-linear-to-r from-[#19191f] via-[#15151a] to-[#111113] px-6 py-5">

                {/* Background Glow */}
                <div className="pointer-events-none absolute -right-10 -top-20 size-48 rounded-full bg-indigo-600/10 blur-3xl" />

                <div className="relative space-y-3">

                    <div className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />

                        <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-indigo-400">
                            Recruiter Workspace
                        </p>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Welcome back,{" "}
                        <span className="bg-linear-to-r from-indigo-300 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                            {user}
                        </span>
                    </h1>

                    <p className="text-sm text-gray-400">
                        Here's what's happening with your hiring activities today.
                    </p>

                </div>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {/* Total Job Posts */}
                <div className="rounded-xl border border-[#29292d] bg-[#141416] p-6 transition-all duration-300 hover:border-indigo-500/30">
                    <div className="mb-5 flex size-10 items-center justify-center rounded-xl bg-[#222226] text-gray-300">
                        <FileText size={21} />
                    </div>

                    <p className="text-sm font-medium text-gray-400">
                        Total Job Posts
                    </p>

                    <h2 className="mt-1 text-[26px] font-bold tracking-tight text-gray-100">
                        {allJobs.length}
                    </h2>
                </div>

                {/* Total Applicants */}
                <div className="rounded-xl border border-[#29292d] bg-[#141416] p-6 transition-all duration-300 hover:border-indigo-500/30">
                    <div className="mb-5 flex size-10 items-center justify-center rounded-xl bg-[#222226] text-gray-300">
                        <Users size={21} />
                    </div>

                    <p className="text-sm font-medium text-gray-400">
                        Total Applicants
                    </p>

                    <h2 className="mt-1 text-[26px] font-bold tracking-tight text-gray-100">
                        1,284
                    </h2>
                </div>

                {/* Active Jobs */}
                <div className="rounded-xl border border-[#29292d] bg-[#141416] p-6 transition-all duration-300 hover:border-indigo-500/30">
                    <div className="mb-5 flex size-10 items-center justify-center rounded-xl bg-[#222226] text-gray-300">
                        <Zap size={21} />
                    </div>

                    <p className="text-sm font-medium text-gray-400">
                        Active Jobs
                    </p>

                    <h2 className="mt-1 text-[26px] font-bold tracking-tight text-gray-100">
                        {activeJobs.length}
                    </h2>
                </div>

                {/* Jobs Closed */}
                <div className="rounded-xl border border-[#29292d] bg-[#141416] p-6 transition-all duration-300 hover:border-indigo-500/30">
                    <div className="mb-5 flex size-10 items-center justify-center rounded-xl bg-[#222226] text-gray-300">
                        <CircleCheck size={21} />
                    </div>

                    <p className="text-sm font-medium text-gray-400">
                        Jobs Closed
                    </p>

                    <h2 className="mt-1 text-[26px] font-bold tracking-tight text-gray-100">
                        {closeJobs.length}
                    </h2>
                </div>

            </div>
        </div>
    );
};

export default RecruiterDashboardPage;