"use client";

import { Bell, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <div className="font-bold text-lg">P</div> {/* Simple Logo Mark */}
          </div>
          <span className="text-xl font-medium tracking-tight text-foreground hidden md:inline-block">
            PostMaker
          </span>
        </div>
      </div>

      {/* Center Search (Google Style) */}
      <div className="flex-1 max-w-2xl mx-4 hidden md:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search posts, accounts, or settings..."
            className="h-12 w-full rounded-full border-none bg-secondary/50 px-11 text-base shadow-none outline-none ring-0 placeholder:text-muted-foreground focus:bg-background focus:ring-2 focus:ring-primary/20 focus:shadow-sm transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:bg-secondary rounded-full h-10 w-10"
        >
          <Bell className="h-5 w-5" />
        </Button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-2">
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  );
}
