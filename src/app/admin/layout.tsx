import { SidebarProvider, Sidebar, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarContent, SidebarInset } from "@/components/ui/sidebar";
import { Hotel, LayoutDashboard, BedDouble, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                 <Link href="/" className="flex items-center gap-2 font-bold text-lg text-sidebar-foreground">
                    <Hotel className="h-6 w-6 text-sidebar-primary" />
                    <span className="font-headline">Hotelify Admin</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Dashboard">
                            <Link href="/admin">
                                <LayoutDashboard />
                                <span>Dashboard</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Bookings">
                            <Link href="/admin/bookings">
                                <CalendarCheck />
                                <span>Bookings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Rooms">
                            <Link href="/admin/rooms">
                                <BedDouble />
                                <span>Rooms</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-muted/30">
            <AdminHeader/>
            <main className="p-4 md:p-6">{children}</main>
        </SidebarInset>
    </SidebarProvider>
  );
}
