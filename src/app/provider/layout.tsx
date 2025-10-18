import { ProviderSidebar } from "@/components/provider-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

import { ProviderHeader } from "../../components/provider-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <ProviderSidebar />
      <main className="min-h-screen w-full">
        <ProviderHeader />
        {children}
      </main>
    </SidebarProvider>
  );
}
