"use client";

import { usePathname } from 'next/navigation';
import { Baby, LayoutDashboard, Mic, Settings, Stethoscope, Users } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/babies', label: 'Baby Profiles', icon: Baby },
  { href: '/cry-analysis', label: 'Cry Analysis', icon: Mic },
  { href: '/community', label: 'Community', icon: Users },
  { href: '/pediatricians', label: 'Pediatricians', icon: Stethoscope },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
            tooltip={{ children: item.label, side: 'right' }}
          >
            <a href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
