import React from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from '../components/DashboardSidebar';

const DashboardLayout = ({ children }) => {
    return (
        <SidebarProvider>

            <DashboardSidebar />

            <main className="flex-1 bg-[#111111]">

                <div className="flex items-center border-b border-[#262626] px-4 py-2">
                    <SidebarTrigger className="text-white hover:bg-[#202023]" />
                </div>

                <div className="w-full min-w-0">
                    {children}
                </div>

            </main>

        </SidebarProvider>
    );
};

export default DashboardLayout;