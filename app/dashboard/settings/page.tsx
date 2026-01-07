"use client";

import { useId } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-0.5">
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>
      <Separator className="my-6" />
      <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
        <aside className="-mx-4 lg:w-1/5">
          <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1 pl-4">
            <Button
              variant="ghost"
              className="justify-start bg-muted hover:bg-muted"
            >
              General
            </Button>
            <Button variant="ghost" className="justify-start">
              Posting Schedule
            </Button>
            <Button variant="ghost" className="justify-start">
              Billing
            </Button>
            <Button variant="ghost" className="justify-start">
              API Keys
            </Button>
          </nav>
        </aside>
        <div className="flex-1 lg:max-w-2xl">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Brand Profile</CardTitle>
                <CardDescription>
                  Customize how your content looks and sounds.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Company Name</label>
                  <Input defaultValue="Acme Inc." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brand Voice</label>
                  <Textarea defaultValue="Professional, helpful, and innovative. We focus on B2B SaaS solutions." />
                  <p className="text-xs text-muted-foreground">
                    Used by AI to fine-tune generated content.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Automation</CardTitle>
                <CardDescription>
                  Configure auto-posting preferences.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <label className="text-base font-medium">
                      Enable Auto-Posting
                    </label>
                    <p className="text-sm text-muted-foreground">
                      Automatically publish approved posts at scheduled times.
                    </p>
                  </div>
                  <div className="h-6 w-11 rounded-full bg-primary/20 p-1">
                    <div className="h-4 w-4 rounded-full bg-primary shadow-sm" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
