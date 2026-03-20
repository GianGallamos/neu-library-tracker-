import {
    SidebarProvider,
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarFooter,
    SidebarTrigger,
    SidebarInset
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { LayoutDashboard, Users, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/dashboard" asChild>
                  <Link href="/admin/dashboard">
                    <LayoutDashboard />
                    Dashboard
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/admin/visitors" asChild>
                  <Link href="/admin/visitors">
                    <Users />
                    Visitors
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="flex-col items-start gap-4">
            <div className="flex items-center gap-2 w-full p-2">
                <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/admin/200/200" alt="Admin" />
                    <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="font-semibold text-sm text-sidebar-foreground">Admin User</span>
                    <span className="text-xs text-sidebar-foreground/70">admin@neu.edu.ph</span>
                </div>
            </div>
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/login">
                        <LogOut />
                        Logout
                      </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between border-b p-4 md:justify-end">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-2xl font-bold tracking-tight md:hidden">Dashboard</h1>
            </header>
            <main className="flex-1 p-4 md:p-8">
             {children}
            </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
