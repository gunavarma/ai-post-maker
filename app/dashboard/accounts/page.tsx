"use client";

import {
  Facebook,
  Instagram,
  Linkedin,
  MoreVertical,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AccountsPage() {
  const accounts = [
    {
      id: "1",
      platform: "LinkedIn",
      name: "Acme Corp",
      email: "admin@acme.com",
      status: "Connected",
      icon: Linkedin,
      color: "bg-[#0077b5]",
    },
    {
      id: "2",
      platform: "Facebook",
      name: "Acme Inc.",
      email: "social@acme.com",
      status: "Connected",
      icon: Facebook,
      color: "bg-[#1877f2]",
    },
    {
      id: "3",
      platform: "Instagram",
      name: "acme_official",
      email: "social@acme.com",
      status: "Disconnected",
      icon: Instagram,
      color: "bg-gradient-to-tr from-[#f09433] to-[#bc1888]",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground">
            Manage your connected social media profiles.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Account
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {accounts.map((account) => (
          <Card key={account.id} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${account.color}`}
              >
                <account.icon className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <CardTitle className="text-lg">{account.platform}</CardTitle>
                <CardDescription className="text-xs">
                  {account.status}
                </CardDescription>
              </div>
              <div className="ml-auto">
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{account.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span className="truncate text-sm font-medium">
                    {account.name}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {account.email}
                  </span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 px-6 py-3">
              <div className="flex w-full items-center justify-between">
                <Badge
                  variant={
                    account.status === "Connected" ? "default" : "secondary"
                  }
                >
                  {account.status}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  {account.status === "Connected" ? "Disconnect" : "Remove"}
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
