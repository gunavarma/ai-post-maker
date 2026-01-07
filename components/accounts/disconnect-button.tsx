"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { disconnectAccount } from "@/app/dashboard/accounts/actions";
import { Loader2 } from "lucide-react";

export function DisconnectButton({ accountId }: { accountId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="outline"
      className="w-full rounded-full border-border hover:bg-destructive/5 hover:text-destructive hover:border-destructive/20 text-muted-foreground font-normal"
      disabled={isPending}
      onClick={() => {
        startTransition(() => disconnectAccount(accountId));
      }}
    >
      {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Disconnect"}
    </Button>
  );
}
