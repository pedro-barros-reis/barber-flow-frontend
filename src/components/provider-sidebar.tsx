import {
  Calendar,
  FileText,
  LayoutDashboard,
  LogOut,
  Scissors,
  Store,
  Users,
} from "lucide-react";

import { ProviderSidebarUser } from "./provider-sidebar-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "./ui/sidebar";

const data = {
  user: {
    name: "Barber",
    email: "barber@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
};

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "",
    icon: LayoutDashboard,
  },
  {
    title: "Barbearia",
    url: "#",
    icon: Store,
  },
  {
    title: "Agenda",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Clientes",
    url: "#",
    icon: Users,
  },
  {
    title: "Relatórios",
    url: "#",
    icon: FileText,
  },
];

export function ProviderSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <div className="bg-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
            <Scissors color="white" size={16} />
          </div>
          <div className="flex flex-col">
            <span className="text-foreground text-sm font-semibold">
              BarberFlow
            </span>
            <span className="text-muted-foreground text-xs">Admin</span>
          </div>
        </div>
        <SidebarSeparator />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <ProviderSidebarUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
