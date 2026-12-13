import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/shared/DashboardSidebar";
import { getSessionOrRedirect } from "@/lib/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await getSessionOrRedirect();

  return (
    <SidebarProvider>
      <DashboardSidebar
        user={{
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        }}
      />
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-teal-900/10 bg-white/85 px-4 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0B0F17]/80">
          <SidebarTrigger aria-label="Toggle sidebar" />
          <p className="text-sm font-medium text-muted-foreground">Dashboard</p>
        </header>
        <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}