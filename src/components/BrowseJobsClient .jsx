'use client'
import React, { useState } from 'react';
import JobCard from './JobCard';
import { Search } from 'lucide-react';


const BrowseJobsClient = ({ jobs }) => {
    const [sortOrder, setSortOrder] = useState('Low to High')
    const filterSalary = [...jobs].sort((a, b) => {
        if (sortOrder === 'Low to High') {
            return Number(a.minSalary) - Number(b.minSalary);
        }

        if (sortOrder === 'High to Low') {
            return Number(b.minSalary) - Number(a.minSalary);
        }

        return 0;
    });
    return (
        <>
            
            <div className="min-w-0 flex-1">

                {/* Header */}
                <div className="mb-5 flex items-center justify-between">

                    <h2 className="text-base font-semibold text-gray-100">
                        Found {jobs.length} Professional Jobs
                    </h2>

                    <div className="flex items-center gap-2">
                        <p className='text-gray-300'>
                            Sort by: 
                        </p>
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="rounded-lg border border-[#29292d] bg-[#141416] px-5 py-2 text-xs text-white outline-none focus:border-indigo-500/50">
                            <option value='Low to High'>Low to High</option>
                            <option value='High to Low'>High to Low</option>
                        </select>
                    </div>

                </div>


                {/* Job Cards */}
                <div className="space-y-2.5">

                    {filterSalary.map((job) => <JobCard
                        job={job}
                        key={job._id}
                    />)}

                </div>

            </div>
        </>
    );
};

export default BrowseJobsClient;