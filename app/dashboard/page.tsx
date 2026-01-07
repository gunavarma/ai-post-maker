"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  PenTool,
  TrendingUp,
  User,
  Users,
  Plus,
  CalendarDays,
  Twitter,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      {/* Google-style Friendly Greeting */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-normal tracking-tight text-foreground md:text-5xl">
          Good morning, John
        </h1>
        <p className="text-xl text-muted-foreground font-light">
          Here's what's happening with your content today.
        </p>
      </div>

      {/* Stats - Flat and Clean */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Posts",
            value: "1,248",
            change: "+12%",
            icon: PenTool,
            color: "text-blue-600",
          },
          {
            label: "Scheduled",
            value: "8",
            change: "Next: 2PM",
            icon: CalendarDays,
            color: "text-orange-500",
          },
          {
            label: "Engagement",
            value: "24.5k",
            change: "+5.2%",
            icon: TrendingUp,
            color: "text-green-600",
          },
          {
            label: "Active Accounts",
            value: "4",
            change: "All synced",
            icon: Users,
            color: "text-purple-600",
          },
        ].map((stat, i) => (
          <Card
            key={i}
            className="border-none shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all cursor-pointer"
          >
            <CardContent className="p-6 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <h3 className="mt-2 text-3xl font-normal text-foreground">
                  {stat.value}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {stat.change.startsWith("+") ? (
                    <span className="text-green-600">{stat.change}</span>
                  ) : (
                    stat.change
                  )}
                </p>
              </div>
              <div
                className={cn("p-3 rounded-full bg-secondary/50", stat.color)}
              >
                <stat.icon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-7">
        {/* Today's Schedule - Timeline feel */}
        <div className="col-span-4 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-normal text-foreground">
              Today's Schedule
            </h2>
            <Button
              variant="ghost"
              className="text-primary hover:bg-primary/5 rounded-full px-4"
            >
              View Calendar
            </Button>
          </div>

          <Card className="border-none shadow-sm">
            <CardContent className="p-0">
              {[
                {
                  time: "10:00 AM",
                  platform: "LinkedIn",
                  content: "AI trends in 2024...",
                  status: "Published",
                },
                {
                  time: "02:00 PM",
                  platform: "Twitter / X",
                  content: "Join our webinar...",
                  status: "Scheduled",
                },
                {
                  time: "04:30 PM",
                  platform: "Instagram",
                  content: "Behind the scenes...",
                  status: "Drafting",
                },
              ].map((post, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-6 border-b border-border/40 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="w-20 text-sm font-medium text-muted-foreground">
                    {post.time}
                  </div>
                  <div className="h-10 w-1 bg-primary/20 rounded-full" />
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">
                      {post.platform}
                    </h4>
                    <p className="text-sm text-muted-foreground truncate max-w-[200px] md:max-w-xs">
                      {post.content}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="rounded-full font-normal px-3 bg-secondary text-secondary-foreground"
                  >
                    {post.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions / Connected Accounts */}
        <div className="col-span-3 space-y-6">
          <h2 className="text-2xl font-normal text-foreground">
            Quick Actions
          </h2>
          <div className="grid gap-4">
            <Button
              size="lg"
              className="w-full justify-start h-16 text-lg font-normal bg-white hover:bg-slate-50 text-foreground border border-border shadow-sm hover:shadow-md transition-all group"
            >
              <div className="bg-blue-50 text-blue-600 p-2 rounded-full mr-4 group-hover:bg-blue-100 transition-colors">
                <PenTool className="h-6 w-6" />
              </div>
              Generate New Post
            </Button>
            <Button
              size="lg"
              className="w-full justify-start h-16 text-lg font-normal bg-white hover:bg-slate-50 text-foreground border border-border shadow-sm hover:shadow-md transition-all group"
            >
              <div className="bg-purple-50 text-purple-600 p-2 rounded-full mr-4 group-hover:bg-purple-100 transition-colors">
                <CalendarDays className="h-6 w-6" />
              </div>
              Check Schedule
            </Button>
          </div>

          <div className="mt-8 pt-8 border-t border-border/40">
            <h3 className="text-lg font-normal mb-4">Connected Accounts</h3>
            <div className="flex gap-2">
              {[Linkedin, Twitter, Instagram, Facebook].map((Icon, i) => (
                <div
                  key={i}
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-border shadow-sm text-muted-foreground hover:text-primary hover:border-primary/30 transition-all cursor-pointer"
                >
                  <Icon className="h-5 w-5" />
                </div>
              ))}
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-secondary/80 cursor-pointer">
                <Plus className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
