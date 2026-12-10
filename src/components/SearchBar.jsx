'use client'
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

const SearchBar = () => {
    const router = useRouter()
    const handleSearch = (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const searchData = Object.fromEntries(formData.entries())
        console.log('search data', searchData);
        const search = searchData.search
        const params = new URLSearchParams()
        params.set('search', search)
        router.push(`/browse-jobs?${params.toString()}`)
    }


    return (
        <div className="rounded-xl border border-[#29292d] bg-[#141416] p-4">

            <form
                onSubmit={handleSearch}
                className="flex items-center gap-4">

                {/* Search Input */}
                <div className="relative flex-1">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                        type="search"
                        name="search"
                        placeholder="Search by job title, keywords..."
                        className="h-10.75 w-full rounded-lg border border-[#29292d] bg-[#1c1c20] pl-9 pr-4 text-sm text-gray-200 outline-none transition-all placeholder:text-gray-500 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10"
                    />
                </div>

                {/* Search Button */}
                <button
                    type="submit"
                    className="h-10.75 rounded-lg bg-white px-6 text-sm font-semibold text-[#18181b] transition-colors hover:bg-gray-200"
                >
                    Search Jobs
                </button>

            </form>

        </div>
    );
};

export default SearchBar;