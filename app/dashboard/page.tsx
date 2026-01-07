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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/generate">
            <Button>
              <PenTool className="mr-2 h-4 w-4" />
              Create New Post
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">
              +14% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Posts upcoming this week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Accounts
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Across 3 platforms</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.5k</div>
            <p className="text-xs text-muted-foreground">+5% increase</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent Activity / Today's Schedule */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>
              You have 3 posts scheduled for today.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                {
                  platform: "Linkedin",
                  icon: Linkedin,
                  time: "10:00 AM",
                  content:
                    "Excited to announce our new feature launch! 🚀 #SaaS #Tech",
                  status: "Posted",
                  variant: "secondary",
                },
                {
                  platform: "Twitter / X",
                  icon: User, // Using User as generic for now or custom path
                  time: "02:00 PM",
                  content: "Join us for a live demo tomorrow. Link in bio.",
                  status: "Scheduled",
                  variant: "outline",
                },
                {
                  platform: "Instagram",
                  icon: Instagram,
                  time: "05:30 PM",
                  content: "Behind the scenes at our office retreat.",
                  status: "Pending Approval",
                  variant: "destructive", // Just for visual distinction
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between space-x-4 rounded-lg border p-4 transition-all hover:bg-muted/50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <item.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none">
                        {item.platform}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.time}
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <p className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {item.content}
                    </p>
                  </div>
                  <Badge
                    variant={item.status === "Posted" ? "default" : "secondary"}
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Connected Accounts Quick View */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Connected Accounts</CardTitle>
            <CardDescription>
              Manage your social media connections.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="rounded-full bg-[#0077b5] p-2 text-white">
                  <Linkedin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">
                    Connected as Company
                  </p>
                </div>
              </div>
              <div className="h-2 w-2 rounded-full bg-green-500" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="rounded-full bg-[#1877f2] p-2 text-white">
                  <Facebook className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">Facebook</p>
                  <p className="text-sm text-muted-foreground">
                    Connected as Page
                  </p>
                </div>
              </div>
              <div className="h-2 w-2 rounded-full bg-green-500" />
            </div>
            <div className="flex items-center justify-between opacity-50">
              <div className="flex items-center space-x-4">
                <div className="rounded-full bg-gradient-to-tr from-[#f09433] to-[#bc1888] p-2 text-white">
                  <Instagram className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">Instagram</p>
                  <p className="text-sm text-muted-foreground">Not Connected</p>
                </div>
              </div>
              <Link href="/dashboard/accounts">
                <Button variant="outline" size="sm">
                  Connect
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
