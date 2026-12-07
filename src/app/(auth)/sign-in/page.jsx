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
import Link from 'next/link';
import { signIn } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';



const SignInPage = () => {
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        // console.log('user data from the form', userData);
        const { data, error } = await signIn.email({
            email: userData.email,
            password: userData.password
        })
        console.log('after submit data', data);
        if (data) {
            router.push('/')
            toast.success(
                <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold">
                        Login Successful!
                    </h3>

                    <p className="text-[12px] text-gray-300">
                        Welcome back to HireLoop. You're now logged in.
                    </p>
                </div>
            );

        }
        if (error) {
            toast.error(
                <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold">
                        Login Failed!
                    </h3>

                    <p className="text-xs text-gray-300">
                        Invalid email or password. Please try again.
                    </p>
                </div>
            );
            return;
        }
    }
    return (
        <div className="mx-auto mt-15 w-full max-w-md rounded-2xl border border-white/10 bg-[#161616] p-6 shadow-xl sm:p-8">

            {/* Heading */}
            <div className="mb-7 text-center">
                <h2 className="text-2xl font-bold text-white">
                    Welcome Back
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                    Sign in to your HireLoop account and continue your journey.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
                <FieldGroup>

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

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <Link
                            href="/forgot-password"
                            className="text-sm font-medium text-[#817BFF] transition hover:text-white hover:underline"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Submit */}
                    <Field>
                        <Button
                            type="submit"
                            className="mt-2 w-full bg-[#5C53FE] text-white hover:bg-indigo-600"
                        >
                            Sign In
                        </Button>
                    </Field>

                </FieldGroup>
            </form>

            {/* Signup Link */}
            <p className="mt-6 text-center text-sm text-gray-400">
                Don&apos;t have an account?{" "}
                <Link
                    href="/sign-up"
                    className="font-semibold text-[#817BFF] transition hover:text-white hover:underline"
                >
                    Create Account
                </Link>
            </p>

        </div>


    );
};

export default SignInPage;