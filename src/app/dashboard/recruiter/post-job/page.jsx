
"use client";

import {
    ArrowRight,
    Building2,
    CalendarDays,
    Euro,
    Globe2,
    MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    RadioGroup,
    RadioGroupItem,
} from "@/components/ui/radio-group";
import { createJob } from "@/lib/actions/jobs";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";


export default function PostJobPage() {
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const jobData = Object.fromEntries(formData.entries());

        console.log("Job Data:", jobData);
        const res = await createJob(jobData)
        // console.log('job create successful', res);
        if (res.insertedId) {
            router.push('/dashboard/recruiter/manage-jobs')
            toast.success(
                <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold">
                        Job Posted Successfully!
                    </h3>

                    <p className="text-[12px] text-gray-300">
                        Your job has been published successfully on HireLoop.
                    </p>
                </div>
            );
        }
    };

    const inputStyle =
        "h-11 border-[#29292d] bg-[#202023] text-white placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-indigo-500";

    const labelStyle =
        "text-xs font-medium text-gray-200";

    const sectionStyle =
        "space-y-5 rounded-xl border border-[#1c1c1f] bg-[#151515] p-5 md:p-6";


    return (
        <div className="min-h-screen w-full min-w-0 bg-[#111111] px-4 py-6 text-white md:px-8">

            <div className="w-full min-w-0">

                {/* Page Header */}
                <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#262626] pb-6 sm:flex-row sm:items-center">

                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                            Post a New Job
                        </h1>

                        <p className="mt-2 text-xs text-gray-400">
                            Fill in the position specifications to attract
                            qualified talent across our network.
                        </p>
                    </div>


                </div>


                {/* Job Form */}
                <form
                    id="post-job-form"
                    onSubmit={handleSubmit}
                    className="w-full min-w-0 space-y-6"
                >

                    {/* 1. Basic Information */}
                    <section className={sectionStyle}>

                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-indigo-500" />

                            <h2 className="text-sm font-semibold text-white">
                                1. Basic Information
                            </h2>
                        </div>


                        {/* Job Title */}
                        <div className="space-y-2">

                            <Label htmlFor="jobTitle" className={labelStyle}>
                                Job Title <span className="text-indigo-400">*</span>
                            </Label>

                            <Input
                                id="jobTitle"
                                name="jobTitle"
                                placeholder="Enter job title"
                                required
                                className={inputStyle}
                            />

                        </div>


                        {/* Company Name & Category */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                            {/* Company */}
                            <div className="space-y-2">

                                <Label htmlFor="company" className={labelStyle}>
                                    Company Name <span className="text-indigo-400">*</span>
                                </Label>

                                <div className="relative">

                                    <Building2
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <Input
                                        id="company"
                                        name="company"
                                        placeholder="Enter company name"
                                        required
                                        className={`${inputStyle} pl-9`}
                                    />

                                </div>
                            </div>

                            {/* Category */}
                            <div className="space-y-2">
                                <Label htmlFor="category" className={labelStyle}>
                                    Job Category <span className="text-indigo-400">*</span>
                                </Label>

                                <Select name="category" required>
                                    <SelectTrigger className={`${inputStyle} w-full p-[20.8px]`}>
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>

                                    <SelectContent className="border border-[#29292d] bg-[#202023] text-white">
                                        <div className="px-2 py-1.5 text-xs text-gray-400">
                                            Select Category
                                        </div>

                                        <SelectItem value="Frontend-Developer">Frontend Developer</SelectItem>
                                        <SelectItem value="Backend-Developer">Backend Developer</SelectItem>
                                        <SelectItem value="Full-Stack-Developer">Full Stack Developer</SelectItem>
                                        <SelectItem value="Ui-Ux-Designer">UI/UX Designer</SelectItem>
                                        <SelectItem value="Digital-Marketer">Digital Marketer</SelectItem>
                                        <SelectItem value="Graphic-Designer">Graphic Designer</SelectItem>
                                        <SelectItem value="Human-Resource">Human Resource</SelectItem>
                                        <SelectItem value="Admin">Admin</SelectItem>
                                        <SelectItem value="Customer-Care-Department">Customer Care Executive</SelectItem>
                                        <SelectItem value="Front-Desk-Executive">Front Desk Executive</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {/* Experience */}
                            <div className="space-y-2">
                                <Label htmlFor="category" className={labelStyle}>
                                    Job Experience <span className="text-indigo-400">*</span>
                                </Label>

                                <Select name="experience" required>
                                    <SelectTrigger className={`${inputStyle} w-full p-[20.8px]`}>
                                        <SelectValue placeholder="Select Experience" />
                                    </SelectTrigger>

                                    <SelectContent className="border border-[#29292d] bg-[#202023] text-white">
                                        <div className="px-2 py-1.5 text-xs text-gray-400">
                                            Select Experience
                                        </div>

                                        <SelectItem value="Fresher">Fresher</SelectItem>
                                        <SelectItem value="Entry-Level">Entry Level</SelectItem>
                                        <SelectItem value="Junior">Junior</SelectItem>
                                        <SelectItem value="Mid-Level">Mid Level</SelectItem>
                                        <SelectItem value="Senior">Senior</SelectItem>
                                        <SelectItem value="Expert">Expert</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                        </div>


                        {/* Job Type */}

                        <div className="space-y-3">

                            <Label className={labelStyle}>
                                Job Type <span className="text-indigo-400">*</span>
                            </Label>

                            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">

                                {[
                                    { label: "Full-time", value: "Full-time" },
                                    { label: "Part-time", value: "Part-time" },
                                    { label: "Contract", value: "Contract" },
                                    { label: "Internship", value: "Internship" },
                                ].map((type) => (

                                    <label key={type.value} className="cursor-pointer">

                                        <input
                                            type="radio"
                                            name="jobType"
                                            value={type.value}
                                            required
                                            className="peer sr-only"
                                        />

                                        <div className="flex h-11 items-center justify-center rounded-lg border border-[#29292d] bg-[#202023] text-xs font-medium text-gray-400 transition-all duration-200 hover:border-indigo-500/50 peer-checked:border-indigo-500 peer-checked:bg-indigo-600/15 peer-checked:text-white">

                                            {type.label}

                                        </div>

                                    </label>

                                ))}

                            </div>

                        </div>

                    </section>


                    {/* 2. Location, Compensation & Timeline */}
                    <section className={sectionStyle}>

                        <div className="flex items-center gap-2">

                            <span className="h-2 w-2 rounded-full bg-indigo-500" />

                            <h2 className="text-sm font-semibold text-white">
                                2. Location, Compensation & Timeline
                            </h2>

                        </div>


                        {/* Remote Work */}
                        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#29292d] bg-[#202023] p-4">

                            <div className="flex items-center gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
                                    <Globe2 size={19} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-white">
                                        Remote Work Allowed
                                    </p>

                                    <p className="mt-1 text-[11px] text-gray-400">
                                        Enable worldwide or distributed candidate applications
                                    </p>
                                </div>

                            </div>

                            <Switch
                                name="isRemote"
                                className="data-checked:bg-indigo-600 data-unchecked:bg-[#3a3a3f]"
                            />

                        </div>


                        {/* Location & Deadline */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                            {/* Location */}
                            <div className="space-y-2">

                                <div className="flex items-center justify-between">

                                    <Label htmlFor="location" className={labelStyle}>
                                        Job Location <span className="text-indigo-400">*</span>
                                    </Label>

                                </div>

                                <div className="relative">

                                    <MapPin
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <Input
                                        id="location"
                                        name="location"
                                        placeholder="Enter job location"
                                        required
                                        className={`${inputStyle} pl-9`}
                                    />

                                </div>

                            </div>

                            {/* Job Status */}
                            <div className="space-y-2">
                                <Label htmlFor="category" className={labelStyle}>
                                    Job Status <span className="text-indigo-400">*</span>
                                </Label>

                                <Select name="category" required>
                                    <SelectTrigger className={`${inputStyle} w-full p-[20.8px]`}>
                                        <SelectValue placeholder="Select Job Status" />
                                    </SelectTrigger>

                                    <SelectContent className="border border-[#29292d] bg-[#202023] text-white">
                                        <div className="px-2 py-1.5 text-xs text-gray-400">
                                            Select Job Status
                                        </div>

                                        <SelectItem value="Active">Active</SelectItem>
                                        <SelectItem value="Pending">Pending</SelectItem>
                                        <SelectItem value="Closed">Closed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {/* Deadline */}
                            <div className="space-y-2">

                                <Label htmlFor="deadline" className={labelStyle}>
                                    Application Deadline
                                </Label>

                                <div className="relative">

                                    <CalendarDays
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <Input
                                        id="deadline"
                                        name="deadline"
                                        type="date"
                                        className={`${inputStyle} pl-9 scheme-dark`}
                                    />

                                </div>

                            </div>

                        </div>


                        {/* Salary & Frequency */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                            {/* Min Salary */}
                            <div className="space-y-2">

                                <Label htmlFor="minSalary" className={labelStyle}>
                                    Min Salary / Rate
                                </Label>

                                <div className="relative">

                                    <Euro
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <Input
                                        id="minSalary"
                                        name="minSalary"
                                        type="number"
                                        min="0"
                                        placeholder="Minimum amount"
                                        className={`${inputStyle} pl-9`}
                                    />

                                </div>

                            </div>


                            {/* Max Salary */}
                            <div className="space-y-2">

                                <Label htmlFor="maxSalary" className={labelStyle}>
                                    Max Salary / Rate
                                </Label>

                                <div className="relative">

                                    <Euro
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <Input
                                        id="maxSalary"
                                        name="maxSalary"
                                        type="number"
                                        min="0"
                                        placeholder="Maximum amount"
                                        className={`${inputStyle} pl-9`}
                                    />

                                </div>

                            </div>


                            {/* Frequency */}
                            <div className="space-y-2">

                                <Label className={labelStyle}>
                                    Frequency
                                </Label>

                                <Select name="frequency">

                                    <SelectTrigger className={`${inputStyle} w-full p-[20.8px]`}>
                                        <SelectValue placeholder="Select Frequency" />
                                    </SelectTrigger>

                                    <SelectContent className="border border-[#29292d] bg-[#202023] text-white">

                                        <div className="px-2 py-1.5 text-xs text-gray-400">
                                            Select Frequency
                                        </div>

                                        <SelectItem
                                            value="per-hour"
                                            className="text-gray-300 focus:bg-indigo-600/20 focus:text-white"
                                        >
                                            Per Hour
                                        </SelectItem>

                                        <SelectItem
                                            value="per-day"
                                            className="text-gray-300 focus:bg-indigo-600/20 focus:text-white"
                                        >
                                            Per Day
                                        </SelectItem>

                                        <SelectItem
                                            value="per-week"
                                            className="text-gray-300 focus:bg-indigo-600/20 focus:text-white"
                                        >
                                            Per Week
                                        </SelectItem>

                                        <SelectItem
                                            value="Per-Month"
                                            className="text-gray-300 focus:bg-indigo-600/20 focus:text-white"
                                        >
                                            Per Month
                                        </SelectItem>

                                        <SelectItem
                                            value="per-year"
                                            className="text-gray-300 focus:bg-indigo-600/20 focus:text-white"
                                        >
                                            Per Year
                                        </SelectItem>

                                    </SelectContent>

                                </Select>

                            </div>

                        </div>

                    </section>


                    {/* 3. Responsibilities & Requirements */}
                    <section className={sectionStyle}>

                        <div className="flex items-center gap-2">

                            <span className="h-2 w-2 rounded-full bg-indigo-500" />

                            <h2 className="text-sm font-semibold text-white">
                                3. Responsibilities & Requirements
                            </h2>

                        </div>


                        {/* Responsibilities */}
                        <div className="space-y-2">

                            <Label htmlFor="responsibilities" className={labelStyle}>
                                Key Responsibilities <span className="text-indigo-400">*</span>
                            </Label>

                            <Textarea
                                id="responsibilities"
                                name="responsibilities"
                                required
                                placeholder="Describe the key responsibilities of this position..."
                                className="min-h-32 resize-y border-[#29292d] bg-[#202023] text-sm leading-6 text-white placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
                            />

                        </div>


                        {/* Requirements */}
                        <div className="space-y-2">

                            <Label htmlFor="requirements" className={labelStyle}>
                                Qualifications & Requirements <span className="text-indigo-400">*</span>
                            </Label>

                            <Textarea
                                id="requirements"
                                name="requirements"
                                required
                                placeholder={"• 3+ years of experience with React, TypeScript, and modern state architectures\n• Solid understanding of DOM performance and component-driven designs\n• Experience partnering closely with product teams and UI/UX designers"}
                                className="min-h-32 resize-y border-[#29292d] bg-[#202023] text-sm leading-6 text-white placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
                            />

                        </div>
                        {/* Job Description */}
                        <div className="space-y-2">

                            <Label htmlFor="description" className={labelStyle}>
                                Job Description <span className="text-indigo-400">*</span>
                            </Label>

                            <Textarea
                                id="description"
                                name="description"
                                required
                                placeholder={"Job Description"}
                                className="min-h-32 resize-y border-[#29292d] bg-[#202023] text-sm leading-6 text-white placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
                            />

                        </div>

                    </section>


                    {/* Bottom Publish Button */}
                    <div className="w-full pb-8">

                        <Button
                            type="submit"
                            className="h-12 w-full rounded-xl bg-indigo-800 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-500"
                        >
                            Publish Job
                            <ArrowRight size={18} className="ml-2" />
                        </Button>

                    </div>

                </form>

            </div>

        </div>
    );
}






