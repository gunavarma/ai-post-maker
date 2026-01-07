"use client";

import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { connectAccount } from "@/app/dashboard/accounts/actions";

export function AddAccountButton() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);

  const handleConnect = async (platform: string) => {
    setLoading(platform);
    const formData = new FormData();
    formData.append("platform", platform);
    await connectAccount(formData);
    setLoading(null);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full px-6 shadow-sm hover:shadow-md transition-all">
          <Plus className="mr-2 h-4 w-4" />
          Add Account
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Social Account</DialogTitle>
          <DialogDescription>
            Choose a platform to connect. This simulates the OAuth flow.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {["LinkedIn", "Facebook", "Instagram"].map((platform) => (
            <Button
              key={platform}
              variant="outline"
              className="justify-between h-14 px-4 rounded-xl"
              onClick={() => handleConnect(platform)}
              disabled={!!loading}
            >
              <div className="flex items-center gap-3">
                {/* Icons would go here */}
                <span className="font-medium">{platform}</span>
              </div>
              {loading === platform && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
