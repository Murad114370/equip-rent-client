import Navbar from '@/components/shared/Navbar';
import Footer from "@/components/layout/Footer";

import React from 'react';

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <body className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </>
    );
};

export default RootLayout;