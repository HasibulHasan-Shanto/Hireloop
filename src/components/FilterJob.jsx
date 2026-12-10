'use client'
import { useRouter } from 'next/navigation';
import React from 'react';

const FilterJob = () => {
    const router = useRouter();

    const handleFilter = (e) => {
        const formData = new FormData(e.currentTarget);
        const filterData = Object.fromEntries(formData.entries());

        console.log('filter data', filterData);

        const params = new URLSearchParams();

        if (filterData.jobType) {
            params.set('jobType', filterData.jobType);
        }

        if (filterData.location) {
            params.set('location', filterData.location);
        }

        if (filterData.category) {
            params.set('category', filterData.category);
        }

        router.push(`/browse-jobs?${params.toString()}`);
    };


    return (
        <form
            onChange={handleFilter}
            className="rounded-xl border border-[#29292d] bg-[#141416] p-5"
        >

            <h2 className="mb-6 text-base font-semibold text-gray-100">
                Filters
            </h2>

            {/* Job Type */}
            <div className="space-y-4">

                <h3 className="text-xs font-semibold text-gray-300">
                    Job Type
                </h3>

                <div className="space-y-3">

                    <label className="flex cursor-pointer items-center justify-between">
                        <span className="flex items-center gap-2 text-xs text-gray-400">
                            <input type="radio" name="jobType" value="Full-time" className="size-4 accent-indigo-500" />
                            Full-time
                        </span>
                        <span className="text-[10px] text-gray-500">42</span>
                    </label>

                    <label className="flex cursor-pointer items-center justify-between">
                        <span className="flex items-center gap-2 text-xs text-gray-400">
                            <input type="radio" name="jobType" value="Part-time" className="size-4 accent-indigo-500" />
                            Part-time
                        </span>
                        <span className="text-[10px] text-gray-500">28</span>
                    </label>

                    <label className="flex cursor-pointer items-center justify-between">
                        <span className="flex items-center gap-2 text-xs text-gray-400">
                            <input type="radio" name="jobType" value="Contract" className="size-4 accent-indigo-500" />
                            Contract
                        </span>
                        <span className="text-[10px] text-gray-500">15</span>
                    </label>

                </div>

            </div>

            <div className="my-5 border-t border-[#29292d]" />

            {/* Location */}
            <div className="space-y-4">

                <h3 className="text-xs font-semibold text-gray-300">
                    Work Location
                </h3>

                <div className="space-y-3">

                    <label className="flex items-center gap-2 text-xs text-gray-400">
                        <input type="radio" name="location" value="Remote" className="size-4 accent-indigo-500" />
                        Remote
                    </label>

                    <label className="flex items-center gap-2 text-xs text-gray-400">
                        <input type="radio" name="location" value="On-site" className="size-4 accent-indigo-500" />
                        On-site
                    </label>

                    <label className="flex items-center gap-2 text-xs text-gray-400">
                        <input type="radio" name="location" value="Hybrid" className="size-4 accent-indigo-500" />
                        Hybrid
                    </label>

                </div>

            </div>

            <div className="my-5 border-t border-[#29292d]" />

            {/* Job Category */}
            <div className="space-y-4">

                <h3 className="text-xs font-semibold text-gray-300">
                    Job Category
                </h3>

                <div className="space-y-3">

                    {[
                        "Frontend Developer",
                        "Backend Developer",
                        "Full Stack Developer",
                        "UI/UX Designer",
                        "Digital Marketer",
                        "Graphic Designer",
                    ].map((category) => (
                        <label
                            key={category}
                            className="flex cursor-pointer items-center gap-2 text-xs text-gray-400"
                        >
                            <input
                                type="radio"
                                name="category"
                                value={category}
                                className="size-4 accent-indigo-500"
                            />
                            {category}
                        </label>
                    ))}

                </div>

            </div>

        </form>
    );
};

export default FilterJob;