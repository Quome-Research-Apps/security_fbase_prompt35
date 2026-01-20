"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Network,
  CalendarClock,
  Megaphone,
  ShieldCheck,
  FileText,
  Building
} from "lucide-react";
import type { Role } from "@/lib/types";

const employeeNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/directory", label: "Directory", icon: Users },
  { href: "/org-chart", label: "Org Chart", icon: Network },
  { href: "/time-off", label: "Time Off", icon: CalendarClock },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
];

const adminNavItems = [
  { href: "/admin/employees", label: "Employees", icon: Users },
  { href: "/admin/requests", label: "Requests", icon: FileText },
  { href: "/admin/announcements", label: "Postings", icon: Building },
];

export function MainNav({ role }: { role: Role }) {
  const pathname = usePathname();

  const isNavItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <SidebarGroup>
        <SidebarMenu>
          {employeeNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton isActive={isNavItemActive(item.href)} tooltip={item.label}>
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>

      {(role === "hr-admin") && (
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <ShieldCheck/>
            Admin Panel
          </SidebarGroupLabel>
          <SidebarMenu>
            {adminNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton isActive={isNavItemActive(item.href)} tooltip={item.label}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      )}
    </>
  );
}
