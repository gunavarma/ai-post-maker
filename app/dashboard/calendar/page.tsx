import {
  ChevronLeft,
  ChevronRight,
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { db } from "@/db/drizzle";
import { posts, brands } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { createClient } from "@/lib/supabase/server";

export default async function CalendarPage() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let events: any[] = [];

  if (user) {
    const userBrands = await db
      .select()
      .from(brands)
      .where(eq(brands.userId, user.id))
      .limit(1);
    if (userBrands.length > 0) {
      const brandPosts = await db
        .select()
        .from(posts)
        .where(eq(posts.brandId, userBrands[0].id));
      events = brandPosts.map((post) => ({
        id: post.id,
        title: (post.content || "").substring(0, 20) + "...",
        platform: post.platform,
        date: post.scheduledAt || post.createdAt,
        type:
          post.platform === "linkedin"
            ? "blue"
            : post.platform === "instagram"
            ? "pink"
            : "gray",
      }));
    }
  }

  // Calculate grid for current month (Mocking October 2025 logic for visual consistency with design or using current date)
  // For dynamic real usage, we should use new Date().
  const today = new Date();
  const currentMonth = today.toLocaleString("default", { month: "long" });
  const currentYear = today.getFullYear();

  // Simple grid logic:
  // Start of month
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const startDay = firstDay.getDay(); // 0-6
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();

  // Generate calendar cells (simple version)
  const totalSlots = 35; // 5 rows x 7 cols

  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-normal tracking-tight text-foreground">
            {currentMonth} {currentYear}
          </h1>
          <div className="flex items-center gap-1 bg-secondary/50 rounded-full p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full hover:bg-white shadow-none hover:shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="h-4 w-[1px] bg-border mx-1" />
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full hover:bg-white shadow-none hover:shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            className="hidden md:flex rounded-full h-9 border-border bg-transparent hover:bg-secondary"
          >
            Today
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hidden md:flex"
          >
            <SlidersHorizontal className="h-5 w-5" />
          </Button>
          <Button className="rounded-full px-6 shadow-md hover:shadow-lg transition-all bg-white text-primary hover:bg-slate-50 border border-border/50">
            <Plus className="mr-2 h-4 w-4" />
            Create
          </Button>
        </div>
      </div>

      <Card className="flex-1 border-none shadow-[0_0_0_1px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="grid grid-cols-7 border-b border-border/40 bg-slate-50/50">
          {days.map((day) => (
            <div
              key={day}
              className="py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground/70"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 flex-1 auto-rows-fr divide-x divide-border/30 bg-white">
          {Array.from({ length: totalSlots }).map((_, i) => {
            const dayNum = i - startDay + 1;
            const isCurrentMonth = dayNum > 0 && dayNum <= daysInMonth;

            // Find events for this day
            const dayEvents = events.filter((e) => {
              const d = new Date(e.date);
              return (
                d.getDate() === dayNum && d.getMonth() === today.getMonth()
              );
            });

            const isToday = dayNum === today.getDate();

            return (
              <div
                key={i}
                className={cn(
                  "min-h-[100px] p-2 transition-colors hover:bg-slate-50/50 flex flex-col gap-1 border-b border-border/30",
                  !isCurrentMonth && "bg-slate-50/30 text-muted-foreground/30"
                )}
              >
                <div className="flex justify-center mb-1">
                  <span
                    className={cn(
                      "text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full",
                      isCurrentMonth
                        ? "text-muted-foreground"
                        : "text-transparent",
                      isToday &&
                        "bg-primary text-primary-foreground font-bold shadow-sm"
                    )}
                  >
                    {isCurrentMonth ? dayNum : ""}
                  </span>
                </div>

                <div className="space-y-1">
                  {isCurrentMonth &&
                    dayEvents.map((event, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "group flex cursor-pointer items-center rounded px-2 py-1 text-[11px] font-medium transition-all hover:scale-[1.02] shadow-sm",
                          event.type === "blue" &&
                            "bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100",
                          event.type === "pink" &&
                            "bg-pink-50 text-pink-700 border border-pink-100 hover:bg-pink-100",
                          event.type === "gray" &&
                            "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200"
                        )}
                      >
                        <span className="truncate">{event.title}</span>
                      </div>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
