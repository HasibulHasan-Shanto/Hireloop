
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, MapPin, SearchAlert, SearchCodeIcon } from 'lucide-react';
import globe from '@/app/assets/globe.png';

const Banner = () => {
    return (


        <section className="relative overflow-hidden bg-[#111111]">

            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={globe}
                    alt="Global Network"
                    fill
                    priority
                    className="object-cover opacity-50"
                />
            </div>

            {/* Banner Content */}
            <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-40 text-center sm:px-5 sm:pt-48 md:pt-54">

                {/* Badge */}
                <div className="mb-7 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-md sm:gap-3 sm:px-5">

                    <span className="text-xl">💼</span>

                    <span className="text-sm font-bold text-white">
                        50,000+
                    </span>

                    <span className="text-xs tracking-wider text-gray-400 sm:text-sm">
                        NEW JOBS THIS MONTH
                    </span>

                </div>

                {/* Heading */}
                <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                    Find Your Dream Job Today
                </h1>

                {/* Description */}
                <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
                    HireLoop connects top talent with world-class companies.
                    Browse thousands of curated opportunities and land your
                    next role — faster.
                </p>

                {/* Search Box */}


                {/* Search Box */}
                <div className="my-6 w-full max-w-3xl rounded-xl border border-gray-700 bg-[#101010] p-3 sm:p-2">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center">

                        {/* Job Search */}
                        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 px-3 py-3 md:border-0 md:px-2 md:py-2">
                            <Search className="shrink-0 text-white" size={20} />

                            <input
                                type="text"
                                name="job"
                                placeholder="Job title, skill or company"
                                className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                            />
                        </div>

                        {/* Divider */}
                        <div className="hidden h-8 w-px bg-gray-700 md:block"></div>

                        {/* Location Search */}
                        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 px-3 py-3 md:border-0 md:px-2 md:py-2">
                            <MapPin className="shrink-0 text-white" size={20} />

                            <input
                                type="text"
                                name="location"
                                placeholder="City or location"
                                className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                            />
                        </div>

                        {/* Search Button */}
                        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5C53FE] px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 md:w-auto">
                            <Search size={18} />
                        </button>

                    </div>
                </div>


            </div>
        </section>

    );
};

export default Banner;
