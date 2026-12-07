import React from 'react';

import Link from "next/link";
import logo from '../app/assets/logo.png'
import Image from 'next/image';
const footerLinks = [
    {
        title: "Product",
        links: [
            { name: "Job discovery", href: "/jobs" },
            { name: "Worker AI", href: "#" },
            { name: "Companies", href: "/companies" },
            { name: "Salary data", href: "#" },
        ],
    },
    {
        title: "Navigations",
        links: [
            { name: "Help center", href: "#" },
            { name: "Career library", href: "#" },
            { name: "Contact", href: "/contact" },
        ],
    },
    {
        title: "Resources",
        links: [
            { name: "Brand Guideline", href: "#" },
            { name: "Newsroom", href: "#" },
        ],
    },
];

const socialLinks = [
    {
        name: "Facebook",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
            </svg>
        ),
    },
    {
        name: "Pinterest",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2a10 10 0 0 0-3.65 19.31c-.04-.79-.01-1.73.2-2.58l1.46-6.2s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.51.77 1.51 1.7 0 1.04-.66 2.6-1 4.04-.29 1.2.6 2.18 1.78 2.18 2.13 0 3.78-2.25 3.78-5.49 0-2.87-2.06-4.88-5-4.88-3.4 0-5.4 2.55-5.4 5.18 0 1.03.4 2.13.9 2.73.1.12.12.23.09.36l-.34 1.38c-.05.22-.18.27-.41.16-1.5-.7-2.43-2.9-2.43-4.67 0-3.8 2.76-7.3 7.96-7.3 4.18 0 7.43 2.98 7.43 6.96 0 4.15-2.62 7.49-6.26 7.49-1.22 0-2.36-.64-2.75-1.4l-.75 2.86c-.27 1.05-1 2.37-1.5 3.17A10 10 0 1 0 12 2Z" />
            </svg>
        ),
    },
    {
        name: "LinkedIn",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.9 0 4.6 2.5 4.6 5.8V21h-3.8v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.4V9Z" />
            </svg>
        ),
    },
];
const Footer = () => {
    return (
        <div>
            <footer className="bg-[#1C1C1C] px-3 pb-0 pt-0 sm:px-0">
                <div className='relative overflow-hidden bg-black'>
                    <div className=" px-6 pb-8 pt-14 sm:px-10 lg:px-12 lg:pb-8 lg:pt-18">

                        {/* Background Effect */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(35,35,35,0.25),transparent_70%)]" />

                        {/* Main Footer */}
                        <div className="relative grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[2.5fr_0.8fr_0.8fr_0.8fr] lg:gap-10">

                            {/* Brand Section */}
                            <div>
                                <Link href="/" className="inline-flex items-center text-[30px] font-extrabold tracking-tight">
                                    <Image
                                    src={logo}
                                    alt={logo}
                                    />
                                </Link>

                                <p className="mt-5 max-w-67.5 text-[15px] leading-6 text-[#666666]">
                                    The AI-native career platform. Built for people who take their work seriously.
                                </p>
                            </div>

                            {/* Footer Links */}
                            {footerLinks.map((section) => (
                                <div key={section.title}>
                                    <h3 className="mb-6 text-xl font-medium text-white">
                                        {section.title}
                                    </h3>

                                    <ul className="space-y-3">
                                        {section.links.map((link) => (
                                            <li key={link.name}>
                                                <Link
                                                    href={link.href}
                                                    className="text-[15px] text-[#666666] transition hover:text-[#5547C9]"
                                                >
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Section */}
                        <div className="relative mt-14 flex flex-col gap-6 sm:mt-16 lg:flex-row lg:items-center lg:justify-between">

                            {/* Social Links */}
                            <div className="flex items-center gap-2">
                                {socialLinks.map((social, index) => (
                                    <Link
                                        key={social.name}
                                        href={social.href}
                                        aria-label={social.name}
                                        className={`flex h-8 w-8 items-center justify-center rounded-md transition ${index === 1
                                            ? "bg-[#5547C9] text-white hover:bg-[#6859E8]"
                                            : "bg-[#111111] text-[#888888] hover:bg-[#292929] hover:text-white"
                                            }`}
                                    >
                                        {social.icon}
                                    </Link>
                                ))}
                            </div>

                            {/* Copyright */}
                            <div className="flex flex-col gap-3 text-xs text-[#666666] sm:flex-row sm:items-center sm:gap-6">
                                <p>Copyright 2024 — Programming Hero</p>

                                <div className="flex flex-wrap items-center gap-4">
                                    <Link href="/terms" className="transition hover:text-white">
                                        Terms &amp; Policy
                                    </Link>

                                    <Link href="/privacy" className="transition hover:text-white">
                                        Privacy Guideline
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;