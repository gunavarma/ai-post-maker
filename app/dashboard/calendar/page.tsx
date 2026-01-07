"use client";

import { ChevronLeft, ChevronRight, MoreHorizontal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const currentDate = new Date();

  // Dummy data for calendar
  const events = [
    { day: 5, title: "Product Launch", platform: "linkedin", type: "default" },
    { day: 8, title: "Weekly Tips", platform: "twitter", type: "outline" },
    { day: 15, title: "Team Photo", platform: "instagram", type: "secondary" },
    { day: 22, title: "Blog Post", platform: "facebook", type: "default" },
    { day: 24, title: "Webinar Promo", platform: "linkedin", type: "default" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Content Calendar</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="font-medium">October 2025</span>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button className="ml-2">
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-0">
          <div className="grid grid-cols-7 gap-px border-b pb-4 text-center text-sm font-semibold text-muted-foreground">
            {days.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-7 auto-rows-[140px] divide-x divide-y">
            {Array.from({ length: 35 }).map((_, i) => {
              const day = i - 2; // Offset for starting day (approx)
              const isCurrentMonth = day > 0 && day <= 31;
              const dayEvents = events.filter((e) => e.day === day);

              return (
                <div
                  key={i}
                  className={cn(
                    "relative p-2 transition-colors hover:bg-muted/50",
                    !isCurrentMonth && "bg-muted/10 text-muted-foreground/50"
                  )}
                >
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isCurrentMonth && "text-foreground",
                      day === 24 &&
                        "flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
                    )}
                  >
                    {day > 0 && day <= 31 ? day : ""}
                  </span>

                  <div className="mt-2 space-y-1">
                    {isCurrentMonth &&
                      dayEvents.map((event, idx) => (
                        <div
                          key={idx}
                          className="group flex cursor-pointer items-center justify-between rounded px-2 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                        >
                          <span className="truncate">{event.title}</span>
                        </div>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
