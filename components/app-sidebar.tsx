"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { getCurrentDemoUser } from "@/lib/demo"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LayoutDashboard, Briefcase, Star, DollarSign, FileText, User, Scale, Settings, Building2 } from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/app/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Jobs",
    href: "/app/jobs",
    icon: Briefcase,
  },
  {
    name: "Ratings",
    href: "/app/ratings",
    icon: Star,
  },
  {
    name: "Finance",
    href: "/app/finance",
    icon: DollarSign,
  },
  {
    name: "Statement",
    href: "/app/statement",
    icon: FileText,
  },
  {
    name: "Profile",
    href: "/app/profile",
    icon: User,
  },
  {
    name: "Legal Help",
    href: "/app/legal",
    icon: Scale,
  },
  {
    name: "Settings",
    href: "/app/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const currentUser = getCurrentDemoUser()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">GigMate</h2>
            <p className="text-xs text-muted-foreground">Gig Worker Platform</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {navigation.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton asChild isActive={pathname === item.href} className="w-full justify-start">
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      {currentUser && (
        <SidebarFooter className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
              <AvatarFallback className="text-xs">
                {currentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground truncate">{currentUser.trade}</p>
            </div>
          </div>
        </SidebarFooter>
      )}
    </Sidebar>
  )
}
