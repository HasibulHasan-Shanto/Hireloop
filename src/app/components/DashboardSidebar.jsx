'use client'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { authClient, useSession } from "@/lib/auth-client"
import {
    LayoutDashboard,
    BriefcaseBusiness,
    Bookmark,
    FileText,
    Wallet,
    Settings,
    Users,
    Building2,
    CreditCard,
    PlusCircle,
    UserRound,
    ChartNoAxesCombined,
    LogOut,
} from "lucide-react";
import Link from "next/link";
import logo from '../assets/logo.png'
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
const menuItemByRole = {
    seeker: [
        {
            id: "dashboard",
            title: "Dashboard",
            url: "seeker/dashboard",
            icon: LayoutDashboard,
        },
        {
            id: "jobs",
            title: "Browse Jobs",
            url: "seeker/dashboard/jobs",
            icon: BriefcaseBusiness,
        },
        {
            id: "saved-jobs",
            title: "Saved Jobs",
            url: "seeker/dashboard/saved-jobs",
            icon: Bookmark,
        },
        {
            id: "applications",
            title: "My Applications",
            url: "seeker/dashboard/applications",
            icon: FileText,
        },
        {
            id: "billing",
            title: "Billing & Plans",
            url: "seeker/dashboard/billing",
            icon: Wallet,
        },
        {
            id: "profile",
            title: "My Profile",
            url: "seeker/dashboard/profile",
            icon: UserRound,
        },
        {
            id: "settings",
            title: "Settings",
            url: "/seeker/dashboard/settings",
            icon: Settings,
        },
    ],

    recruiter: [
        {
            id: "dashboard",
            title: "Dashboard",
            url: "/dashboard/recruiter",
            icon: LayoutDashboard,
        },
        {
            id: "manage-jobs",
            title: "Manage Jobs",
            url: "/dashboard/recruiter/manage-jobs",
            icon: BriefcaseBusiness,
        },
        {
            id: "post-job",
            title: "Post a Job",
            url: "/dashboard/recruiter/post-job",
            icon: PlusCircle,
        },
        {
            id: "applications",
            title: "Applications",
            url: "/dashboard/recruiter/applications",
            icon: FileText,
        },
        {
            id: "company",
            title: "Company Profile",
            url: "/dashboard/recruiter/company",
            icon: Building2,
        },
        {
            id: "analytics",
            title: "Analytics",
            url: "/dashboard/recruiter/analytics",
            icon: ChartNoAxesCombined,
        },
        {
            id: "billing",
            title: "Billing & Plans",
            url: "/dashboard/recruiter/billing",
            icon: CreditCard,
        },
        {
            id: "settings",
            title: "Settings",
            url: "/dashboard/recruiter/settings",
            icon: Settings,
        },
    ],

    admin: [
        {
            id: "dashboard",
            title: "Dashboard Overview",
            url: "admin/dashboard",
            icon: LayoutDashboard,
        },
        {
            id: "users",
            title: "Manage Users",
            url: "admin/dashboard/users",
            icon: Users,
        },
        {
            id: "companies",
            title: "Manage Companies",
            url: "admin/dashboard/companies",
            icon: Building2,
        },
        {
            id: "jobs",
            title: "Manage Jobs",
            url: "admin/dashboard/jobs",
            icon: BriefcaseBusiness,
        },
        {
            id: "payments",
            title: "Payments",
            url: "admin/dashboard/payments",
            icon: CreditCard,
        },
        {
            id: "analytics",
            title: "Analytics",
            url: "admin/dashboard/analytics",
            icon: ChartNoAxesCombined,
        },
        {
            id: "settings",
            title: "Settings",
            url: "admin/dashboard/settings",
            icon: Settings,
        },
    ],
};
export function DashboardSidebar() {
    const router = useRouter()
    const pathname = usePathname()
    const { data: session } = useSession()
    const user = session?.user
    const role = session?.user?.role?.toLowerCase();

    const menuItem = menuItemByRole[role] || []
    // console.log('role base dashboard', menuItem);
    return (

        <Sidebar className="border-r border-[#262626] bg-black text-white">

            {/* Sidebar Header */}
            <SidebarHeader className="gap-5 border-b border-[#262626] bg-black p-4">

                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image
                        src={logo}
                        alt="HireLoop Logo"
                        width={150}
                        height={45}
                        priority
                        className="h-auto w-36 object-contain"
                    />
                </Link>

                {/* User Profile */}
                <div className="flex items-center gap-3 rounded-xl border border-[#262626] bg-[#111111] p-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#262626] text-white">
                        {user?.image ? (
                            <Image
                                src={user.image}
                                alt={user.name || "User"}
                                width={40}
                                height={40}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <span className="text-lg font-bold uppercase">
                                {user?.name?.charAt(0) || "U"}
                            </span>
                        )}
                    </div>

                    <div className="min-w-0 flex-1">
                        <h6 className="truncate text-sm font-semibold text-white">
                            {user?.name}
                        </h6>

                        <p className="mt-0.5 text-xs capitalize text-gray-400">
                            {role}
                        </p>
                    </div>
                </div>
            </SidebarHeader>

            {/* Sidebar Content */}
            <SidebarContent className="bg-black px-3 py-4">

                <SidebarGroup>
                    <SidebarMenu className="gap-1">
                        {menuItem.map((menu) => {
                            const Icon = menu.icon;

                            return (
                                <SidebarMenuItem key={menu.id}>
                                    <SidebarMenuButton
                                        isActive={
                                            pathname === menu.url ||
                                            (menu.title === "Dashboard" && pathname === `/dashboard/${role}`)
                                        }
                                        render={<Link href={menu.url} />}
                                        className="h-11 rounded-lg px-3 text-gray-400 transition-all hover:bg-[#1A1A1A] hover:text-white data-[active=true]:bg-[#1A1A1A] data-[active=true]:text-white"
                                    >
                                        <Icon size={19} />
                                        <span className="text-[16px] font-medium">
                                            {menu.title}
                                        </span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>

            </SidebarContent>

            {/* Sidebar Footer */}

            <SidebarFooter className="gap-4 border-t border-[#262626] bg-black p-4">

                {/* Logout Button */}
                <button
                    onClick={async () => {
                        await authClient.signOut();
                        router.push('/');
                    }}
                    className="group flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3.5 text-sm font-semibold text-red-400 shadow-sm shadow-red-500/5 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/20 hover:text-red-300 hover:shadow-md hover:shadow-red-500/10 active:scale-[0.98]"
                >
                    <LogOut
                        size={20}
                        className="transition-transform duration-300 group-hover:-translate-x-1"
                    />
                    <span>Log Out</span>
                    <span className="ml-auto text-xs text-red-500/70 group-hover:text-red-400">
                        →
                    </span>
                </button>
                {/* Copyright */}
                <p className="text-center text-xs text-gray-500">
                    © 2026 HireLoop. All rights reserved.
                </p>

            </SidebarFooter>


        </Sidebar>

    )
}