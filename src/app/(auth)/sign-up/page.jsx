'use client'
import React from 'react';
import { Button } from "@/components/ui/button"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { signUp } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
const SignUpPage = () => {
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        // console.log('user data from the form', userData);

        const { data, error } = await signUp.email({
            name: userData.name,
            email: userData.email,
            password: userData.password,
            role: userData.role
        })
        console.log('after submit data', data);
        if (data) {
            router.push('/')
            toast.success(
                <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold">
                        Account Created Successfully!
                    </h3>

                    <p className="text-[12px] text-gray-300">
                        Welcome to HireLoop! Your account has been created successfully.
                    </p>
                </div>
            );
        }
        if (error) {
            toast.error(
                <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold">
                        Account Creation Failed!
                    </h3>

                    <p className="text-[12px] text-gray-300">
                        {error.message}
                    </p>
                </div>
            );
        }
    }
    return (

        <div className="mx-auto mt-15 w-full max-w-md rounded-2xl border border-white/10 bg-[#161616] p-6 shadow-xl sm:p-8">

            {/* Heading */}
            <div className="mb-7 text-center">
                <h2 className="text-2xl font-bold text-white">
                    Create Your Account
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                    Join HireLoop and find your dream opportunity.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
                <FieldGroup>

                    {/* Account Type */}
                    <Field>
                        <FieldLabel className="text-gray-200">
                            I want to join as
                        </FieldLabel>

                        <div className="grid grid-cols-3 gap-3">

                            {/* Seeker */}
                            <label className="cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="seeker"
                                    defaultChecked
                                    required
                                    className="peer sr-only"
                                />
                                <div className="rounded-lg border border-white/10 bg-[#222222] p-4 text-center transition peer-checked:border-[#5C53FE] peer-checked:bg-[#5C53FE]/10">
                                    <h3 className="font-semibold text-white">
                                        Seeker
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Find your dream job
                                    </p>
                                </div>
                            </label>

                            {/* Recruiter */}
                            <label className="cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    required
                                    className="peer sr-only"
                                />
                                <div className="rounded-lg border border-white/10 bg-[#222222] p-4 text-center transition peer-checked:border-[#5C53FE] peer-checked:bg-[#5C53FE]/10">
                                    <h3 className="font-semibold text-white">
                                        Recruiter
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Hire talented people
                                    </p>
                                </div>
                            </label>
                            {/* Admin */}
                            <label className="cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="Admin"
                                    required
                                    className="peer sr-only"
                                />

                                <div className="rounded-lg border border-white/10 bg-[#222222] p-4 text-center transition peer-checked:border-[#5C53FE] peer-checked:bg-[#5C53FE]/10">
                                    <h3 className="font-semibold text-white">
                                        Admin
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Manage the HireLoop
                                    </p>
                                </div>
                            </label>

                        </div>
                    </Field>

                    {/* Full Name */}
                    <Field>
                        <FieldLabel htmlFor="name" className="text-gray-200">
                            Full Name
                        </FieldLabel>
                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Jordan Lee"
                            required
                            className="border-white/10 bg-[#222222] text-white placeholder:text-gray-500 focus-visible:ring-[#5C53FE]"
                        />
                    </Field>

                    {/* Email */}
                    <Field>
                        <FieldLabel htmlFor="email" className="text-gray-200">
                            Email Address
                        </FieldLabel>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="name@example.com"
                            required
                            className="border-white/10 bg-[#222222] text-white placeholder:text-gray-500 focus-visible:ring-[#5C53FE]"
                        />
                        <FieldDescription className="text-gray-500">
                            We'll send account updates to this address.
                        </FieldDescription>
                    </Field>

                    {/* Password */}
                    <Field>
                        <FieldLabel htmlFor="password" className="text-gray-200">
                            Password
                        </FieldLabel>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            required
                            className="border-white/10 bg-[#222222] text-white placeholder:text-gray-500 focus-visible:ring-[#5C53FE]"
                        />
                    </Field>

                    {/* Confirm Password */}
                    <Field>
                        <FieldLabel htmlFor="confirmPassword" className="text-gray-200">
                            Confirm Password
                        </FieldLabel>
                        <Input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            required
                            className="border-white/10 bg-[#222222] text-white placeholder:text-gray-500 focus-visible:ring-[#5C53FE]"
                        />
                    </Field>

                    {/* Submit */}
                    <Field>
                        <Button
                            type="submit"
                            className="mt-2 w-full bg-[#5C53FE] text-white hover:bg-indigo-600"
                        >
                            Create Account
                        </Button>
                    </Field>

                </FieldGroup>
            </form>

            {/* Login Link */}
            <p className="mt-6 text-center text-sm text-gray-400">
                Already have an account?{" "}
                <a
                    href="/sign-in"
                    className="font-semibold text-[#817BFF] transition hover:text-white hover:underline"
                >
                    Sign In
                </a>
            </p>

        </div>

    );
};

export default SignUpPage;