import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { itemsSystems } from '@/config/navigation';
import { cn } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export function NavMain() {
  const page = usePage();
  const [expandedItems, setExpandedItems] = useState({});
  const items = itemsSystems;

  const hasActiveChild = item => {
    if (!item.links) return false;
    return item.links.some(link => link.href === page.url);
  };

  useEffect(() => {
    const newExpandedItems = {};
    items.forEach(item => {
      if (item.links && hasActiveChild(item)) {
        newExpandedItems[item.title] = true;
      }
    });
    setExpandedItems(prev => ({ ...prev, ...newExpandedItems }));
  }, [page.url, items]);

  const toggleSubmenu = title => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <SidebarGroup className="px-2 py-0 pt-4">
      <SidebarMenu>
        {items.map(item => {
          if (item.separator) {
            return <SidebarSeparator key="separator" />;
          }
          return (
            <SidebarMenuItem key={item.title}>
              {item.links ? (
                <>
                  <SidebarMenuButton
                    onClick={() => toggleSubmenu(item.title)}
                    isActive={item.href === page.url || hasActiveChild(item)}
                    tooltip={{ children: item.title }}
                    className="group"
                  >
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                    <ChevronDown
                      className={cn(
                        'ml-auto h-4 w-4 shrink-0 transition-transform duration-200',
                        expandedItems[item.title] ? 'rotate-180' : ''
                      )}
                    />
                  </SidebarMenuButton>
                  <SidebarMenuSub
                    open={expandedItems[item.title]}
                    className={cn(
                      'overflow-hidden transition-all duration-200',
                      expandedItems[item.title] ? 'max-h-[500px]' : 'max-h-0'
                    )}
                  >
                    {item.links.map(link => (
                      <SidebarMenuItem key={link.title}>
                        <SidebarMenuButton
                          asChild
                          isActive={link.href === page.url}
                          tooltip={{ children: link.title }}
                        >
                          <Link href={link.href}>
                            <span>{link.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenuSub>
                </>
              ) : (
                <SidebarMenuButton
                  asChild
                  isActive={item.href === page.url}
                  tooltip={{ children: item.title }}
                >
                  <Link href={item.href}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
