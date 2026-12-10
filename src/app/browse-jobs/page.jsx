import { getJobs } from '@/lib/api/jobs';
import React from 'react';
import BrowseJobsClient from '@/components/BrowseJobsClient ';
import SearchBar from '@/components/SearchBar';
import FilterJob from '@/components/FilterJob';

const BrowseJobsPage = async ({ searchParams }) => {

    const search = await searchParams
    const query = new URLSearchParams(search).toString()
    // console.log('search url is here',  query);
    const jobs = await getJobs(query)

    return (
        <div className="mx-auto mt-30 max-w-7xl p-5">

            <SearchBar></SearchBar>
            <div className="flex gap-4 py-8">

                {/* Left Sidebar */}
                <div className="w-[20%] shrink-0">

                    <FilterJob></FilterJob>

                </div>


                {/* Right Job Listings */}
                <BrowseJobsClient jobs={jobs} />

            </div>
        </div>
    );
};

export default BrowseJobsPage;