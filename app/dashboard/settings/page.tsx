"use client";

import { useId } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-normal tracking-tight text-foreground">
          Settings
        </h1>
        <p className="text-lg text-muted-foreground font-light">
          Manage your account preferences and workspace configuration.
        </p>
      </div>

      <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0 mt-8">
        <aside className="-mx-4 lg:w-1/5">
          <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1 pl-4">
            {["General", "Posting Schedule", "Billing", "API Keys"].map(
              (item, i) => (
                <Button
                  key={item}
                  variant="ghost"
                  className={`justify-start rounded-full px-4 text-base font-medium h-10 ${
                    i === 0
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary/50"
                  }`}
                >
                  {item}
                </Button>
              )
            )}
          </nav>
        </aside>

        <div className="flex-1 lg:max-w-3xl">
          <div className="space-y-6">
            <Card className="border-none shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-medium">
                  Brand Profile
                </CardTitle>
                <CardDescription className="text-base font-normal">
                  Customize how your content looks and sounds.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 px-6 pb-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Company Name
                  </label>
                  <Input
                    defaultValue="Acme Inc."
                    className="h-12 bg-secondary/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Brand Voice
                  </label>
                  <Textarea
                    defaultValue="Professional, helpful, and innovative. We focus on B2B SaaS solutions."
                    className="min-h-[120px] bg-secondary/20 resize-none text-base p-4 leading-relaxed"
                  />
                  <p className="text-xs text-muted-foreground">
                    This context helps our AI generate more accurate posts for
                    your brand.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
              <CardHeader className="px-6 pt-6">
                <CardTitle className="text-xl font-medium">
                  Automation
                </CardTitle>
                <CardDescription className="text-base font-normal">
                  Configure auto-posting preferences.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 pb-8">
                <div className="flex items-center justify-between rounded-2xl border border-border/50 p-5 bg-secondary/10">
                  <div className="space-y-1">
                    <label className="text-base font-medium text-foreground">
                      Enable Auto-Posting
                    </label>
                    <p className="text-sm text-muted-foreground">
                      Automatically publish approved posts at scheduled times.
                    </p>
                  </div>
                  {/* Custom Toggle Switch styling */}
                  <div className="h-7 w-12 rounded-full bg-primary/20 p-1 cursor-pointer transition-colors hover:bg-primary/30 relative">
                    <div className="h-5 w-5 rounded-full bg-primary shadow-sm absolute right-1 transition-all" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end pt-4">
              <Button
                size="lg"
                className="rounded-full shadow-md text-base px-8"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
