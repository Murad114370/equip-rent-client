import React from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import DashboardSidebar from '@/components/dashboard/shared/DashboardSidebar';


const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <SidebarProvider>
                <DashboardSidebar />
                <main>
                    <SidebarTrigger />
                    {children}
                </main>
            </SidebarProvider>        </div>
    );
};

export default DashboardLayout;