
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Award, ChevronDown, LayoutDashboard, LogOut, Menu, UserRound, X } from 'lucide-react';
import logo from '../app/assets/logo.png';
import { authClient, useSession } from '@/lib/auth-client';

const Header = () => {
    const [show, setShow] = useState(false)
    const router = useRouter()
    const pathName = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const { data: session } = useSession()
    const user = session?.user
    const role = user?.role.toLowerCase();
    // console.log('right now logged in user here', user);
    const navLinks = [
        { name: 'Browse Jobs', href: '/browse-jobs' },
        { name: 'Company', href: '/companies' },
        { name: 'Pricing', href: '/pricing' },
    ];

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <header className="absolute top-10 left-1/2 z-50 w-full max-w-7xl -translate-x-1/2 px-4">

            <div className="rounded-xl bg-[#222222]/95 p-4 shadow-lg backdrop-blur-md">

                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link href="/" onClick={closeMenu}>
                        <Image
                            src={logo}
                            alt="HireLoop Logo"
                            width={150}
                            height={45}
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-9 md:flex">

                        {navLinks.map((link) => {

                            const isActive =
                                pathName === link.href ||
                                pathName.startsWith(`${link.href}/`);

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`text-[17px] transition-all ${isActive
                                        ? 'font-bold text-indigo-500'
                                        : 'text-white hover:text-indigo-400'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}

                        <div className="h-7 w-px bg-white/20"></div>

                        {
                            user ? (
                                <div className="relative">

                                    {/* User Profile Button */}
                                    <div
                                        onClick={() => setShow(!show)}
                                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#1A1A1A] px-4 py-1.5 transition hover:border-indigo-500/40"
                                    >
                                        {/* User Avatar */}
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
                                            {user.name?.charAt(0).toUpperCase()}
                                        </div>

                                        {/* User Info */}
                                        <div className="hidden sm:block">
                                            <p className="max-w-28 truncate text-sm font-semibold text-white">
                                                {user.name?.trim().split(/\s+/).slice(0, 2).join(" ")}
                                            </p>

                                            <p className="text-[11px] text-gray-400">
                                                {user.role}
                                            </p>
                                        </div>

                                        {/* Dropdown Icon */}
                                        {/* <ChevronDown
                                            size={16}
                                            className={`text-gray-400 transition-transform duration-200 ${show ? "rotate-180" : ""
                                                }`}
                                        /> */}
                                    </div>

                                    {/* Dropdown Menu */}
                                    {show && (
                                        <div className="absolute right-0 top-full z-50 mt-3 w-60 rounded-xl border border-white/10 bg-[#1A1A1A] p-2 shadow-2xl shadow-black/40">

                                            {/* Profile */}

                                            <div className="space-y-2">
                                                {/* User Profile */}
                                                <div
                                                    onClick={() => setShow(false)}
                                                    className="flex items-center gap-3 rounded-lg px-3 py-3 transition hover:bg-white/5"
                                                >
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-400">
                                                        <UserRound size={20} />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold text-white">
                                                            {user.name}
                                                        </p>

                                                        <p className="text-xs capitalize text-gray-400">
                                                            {user.role}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Dashboard Link */}
                                                <Link
                                                    href={`/dashboard/${role}`}
                                                    onClick={() => setShow(false)}
                                                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
                                                >
                                                    <LayoutDashboard size={19} />
                                                    Dashboard
                                                </Link>
                                            </div>


                                            <div className="my-2 border-t border-white/10" />

                                            {/* Logout Button */}
                                            <button
                                                onClick={async () => {
                                                    await authClient.signOut()
                                                    router.push('/')
                                                }}
                                                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                                            >
                                                <LogOut size={18} />
                                                Log Out
                                            </button>

                                        </div>
                                    )}

                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link
                                        href="/sign-in"
                                        className="text-[17px] font-medium text-indigo-400 transition hover:text-indigo-300"
                                    >
                                        Sign In
                                    </Link>

                                    <Link
                                        href="/sign-up"
                                        className="rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 px-5 py-3 text-[17px] font-semibold text-white transition hover:opacity-90"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            )
                        }

                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                    >
                        {isOpen ? (
                            <X size={27} />
                        ) : (
                            <Menu size={27} />
                        )}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <nav className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 md:hidden">

                        {navLinks.map((link) => {

                            const isActive =
                                pathName === link.href ||
                                pathName.startsWith(`${link.href}/`);

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={closeMenu}
                                    className={`rounded-lg px-3 py-3 text-[16px] transition ${isActive
                                        ? 'bg-indigo-500/10 font-bold text-indigo-400'
                                        : 'text-white hover:bg-white/5 hover:text-indigo-400'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}

                        <div className="my-2 border-t border-white/10"></div>

                        <Link
                            href="/sign-in"
                            onClick={closeMenu}
                            className="rounded-lg px-3 py-3 text-[16px] font-medium text-indigo-400 hover:bg-white/5"
                        >
                            Sign In
                        </Link>

                        <Link
                            href="/sign-up"
                            onClick={closeMenu}
                            className="rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 px-5 py-3 text-center text-[16px] font-semibold text-white transition hover:opacity-90"
                        >
                            Get Started
                        </Link>

                    </nav>
                )}

            </div>

        </header>
    );
};

export default Header;
