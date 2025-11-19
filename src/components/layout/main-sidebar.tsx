'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  BrainCircuit,
  LayoutDashboard,
  ClipboardCheck,
  Beaker,
  Puzzle,
  TerminalSquare,
  Users,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/code-analysis', label: 'Code Analysis', icon: ClipboardCheck },
  { href: '/test-case-generator', label: 'Test Cases', icon: Beaker },
  { href: '/dsa-problems', label: 'DSA Problems', icon: Puzzle },
  { href: '/sandbox', label: 'Sandbox', icon: TerminalSquare },
  { href: '/collaboration', label: 'Collaboration', icon: Users },
];

export function MainSidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return name.substring(0, 2);
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-semibold text-sidebar-foreground">AlgoAce</h1>
        </div>
      </SidebarHeader>
      
      <SidebarMenu className="flex-1 px-4">
        {menuItems.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <Link href={href} passHref>
              <SidebarMenuButton
                as="a"
                isActive={pathname === href}
                tooltip={label}
              >
                <Icon />
                <span>{label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      
      <Separator className="my-2 bg-sidebar-border" />

      <SidebarFooter>
        <SidebarGroup>
          {user && (
            <div className="flex items-center gap-3 p-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-medium text-sidebar-foreground">
                  {user.displayName || user.email}
                </span>
                 <Button variant="link" size="sm" onClick={signOut} className="h-auto p-0 justify-start text-xs text-muted-foreground hover:text-primary">
                  Sign Out
                </Button>
              </div>
            </div>
          )}
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  );
}
