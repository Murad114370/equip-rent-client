import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
// import { Toaster } from "@/components/ui/toast";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "EquipRent — Equipment Rental Marketplace",
  description: "Rent verified equipment by day, week, or month with secure checkout.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          
          <main>
            {children}
            <ToastContainer />
            </main>
        </ThemeProvider>
      </body>
    </html>
  );
}