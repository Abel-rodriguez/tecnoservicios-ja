
import React, { memo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { LucideIcon } from 'lucide-react';

interface MenuItem {
  title: string;
  url: string;
  icon: LucideIcon;
  show: boolean;
}

interface MemoizedNavigationProps {
  menuItems: MenuItem[];
  isCollapsed: boolean;
}

const MemoizedNavigation = memo(({ menuItems, isCollapsed }: MemoizedNavigationProps) => {
  const location = useLocation();

  return (
    <SidebarMenu className={`transition-all duration-300 ${
      isCollapsed ? 'space-y-2' : 'space-y-1'
    }`}>
      {menuItems
        .filter(item => item.show)
        .map((item) => {
          const isActive = location.pathname === item.url;
          const Icon = item.icon;
          
          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={isActive}
                tooltip={isCollapsed ? item.title : undefined}
                className={`transition-all duration-200 hover:bg-accent hover:text-accent-foreground data-[active=true]:bg-accent data-[active=true]:text-accent-foreground ${
                  isCollapsed 
                    ? 'h-10 w-10 p-0 justify-center rounded-lg hover:shadow-sm' 
                    : 'h-10 px-3 rounded-lg'
                }`}
              >
                <Link 
                  to={item.url}
                  className={`flex items-center w-full transition-all duration-200 ${
                    isCollapsed 
                      ? 'justify-center' 
                      : 'gap-3 px-0'
                  } ${
                    isActive 
                      ? 'text-accent-foreground font-medium' 
                      : 'text-foreground hover:text-accent-foreground'
                  }`}
                >
                  <Icon className={`flex-shrink-0 transition-all duration-200 ${
                    isCollapsed 
                      ? 'h-5 w-5' 
                      : 'h-5 w-5'
                  } ${
                    isActive 
                      ? 'text-accent-foreground' 
                      : 'text-muted-foreground group-hover:text-accent-foreground'
                  }`} />
                  {!isCollapsed && (
                    <span className="transition-opacity duration-300 opacity-100 truncate font-medium">
                      {item.title}
                    </span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
    </SidebarMenu>
  );
});

MemoizedNavigation.displayName = 'MemoizedNavigation';

export default MemoizedNavigation;
