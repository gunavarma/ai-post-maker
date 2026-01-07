"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  PenTool,
  CalendarDays,
  Users,
  Settings,
  LogOut,
  Zap,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Generate Post",
    href: "/dashboard/generate",
    icon: PenTool,
  },
  {
    title: "Calendar",
    href: "/dashboard/calendar",
    icon: CalendarDays,
  },
  {
    title: "Accounts",
    href: "/dashboard/accounts",
    icon: Users,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-background/50 hidden md:block">
      <div className="flex h-full flex-col px-3 py-4">
        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          <div className="px-3 mb-2">
            <Button
              className="w-full justify-start gap-2 rounded-full h-12 text-base shadow-md hover:shadow-lg transition-all"
              size="lg"
            >
              <div className="bg-white/20 p-1 rounded-full">
                <Plus className="h-5 w-5" />
              </div>
              Create New
            </Button>
          </div>
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 rounded-r-full px-4 py-3 text-sm font-medium transition-colors mr-2",
                  isActive
                    ? "bg-primary/10 text-primary" // Google style active
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn("h-5 w-5", isActive ? "fill-current" : "")}
                />
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="border-t border-border pt-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>
    </aside>
  );
}
