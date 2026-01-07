import {
  Facebook,
  Instagram,
  Linkedin,
  MoreHorizontal,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { db } from "@/db/drizzle";
import { socialAccounts, brands } from "@/db/schema";
import { eq } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";
import { AddAccountButton } from "@/components/accounts/add-account-button";
import { DisconnectButton } from "@/components/accounts/disconnect-button";

export default async function AccountsPage() {
  const user = await currentUser();

  let accounts: any[] = [];

  if (user) {
    // Fetch user's brand (first one)
    const userBrands = await db
      .select()
      .from(brands)
      .where(eq(brands.userId, user.id))
      .limit(1);

    if (userBrands.length > 0) {
      accounts = await db
        .select()
        .from(socialAccounts)
        .where(eq(socialAccounts.brandId, userBrands[0].id));
    }
  }

  // Helper to get icon
  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "linkedin":
        return Linkedin;
      case "facebook":
        return Facebook;
      case "instagram":
        return Instagram;
      default:
        return MoreHorizontal;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "linkedin":
        return "text-[#0077b5] bg-[#0077b5]/10";
      case "facebook":
        return "text-[#1877f2] bg-[#1877f2]/10";
      case "instagram":
        return "text-[#E1306C] bg-[#E1306C]/10";
      default:
        return "text-gray-500 bg-gray-100";
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-normal tracking-tight text-foreground">
            Accounts
          </h1>
          <p className="text-lg text-muted-foreground font-light">
            Manage your connected social media profiles.
          </p>
        </div>
        <AddAccountButton />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {accounts.map((account) => {
          const Icon = getPlatformIcon(account.platform);
          const colorClass = getPlatformColor(account.platform);
          // Cast to any for profileData access if strictly typed
          const profile = account.profileData as any;

          return (
            <Card
              key={account.id}
              className="relative overflow-hidden border-none shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full",
                    colorClass
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <CardTitle className="text-lg font-medium text-foreground capitalize">
                    {account.platform}
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-xs text-muted-foreground font-medium">
                      Connected
                    </span>
                  </div>
                </div>
                <div className="ml-auto">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-8 w-8"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl">
                  <Avatar className="h-10 w-10 border-2 border-background">
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {profile?.name?.[0] || account.platform[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col overflow-hidden">
                    <span className="truncate text-sm font-medium text-foreground">
                      {profile?.name || "Unknown Page"}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      Token: ••••••••
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 mt-6">
                  <DisconnectButton accountId={account.id} />
                </div>
              </CardContent>
            </Card>
          );
        })}

        {/* Add New Card Slot (Visual Only, action is same as button) */}
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-slate-50/50 h-full min-h-[220px] opacity-70">
          <div className="h-12 w-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
            <Plus className="h-6 w-6" />
          </div>
          <span className="font-medium text-muted-foreground">
            Connect new platform
          </span>
        </div>
      </div>
    </div>
  );
}
