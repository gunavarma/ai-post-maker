"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db/drizzle";
import { socialAccounts, brands, users } from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

// Helper to get current user brand (for MVP assume 1 brand per user or first brand)
async function getBrandId() {
  const user = await currentUser();
  if (!user) return null;

  const userBrands = await db
    .select()
    .from(brands)
    .where(eq(brands.userId, user.id))
    .limit(1);

  if (userBrands.length === 0) {
    // Check if user exists in public.users, if not create them (Sync Logic)
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.id, user.id))
      .limit(1);

    if (existingUser.length === 0) {
      await db.insert(users).values({
        id: user.id,
        email: user.emailAddresses[0]?.emailAddress || "",
        fullName: user.fullName,
      });
    }

    // Auto-create brand
    const [newBrand] = await db
      .insert(brands)
      .values({
        userId: user.id,
        name: user.fullName || "My Brand",
      })
      .returning();
    return newBrand.id;
  }

  return userBrands[0].id;
}

export async function connectAccount(formData: FormData) {
  const platform = formData.get("platform") as string;
  const brandId = await getBrandId();

  if (!brandId) redirect("/login");

  // MOCK OAuth Flow:
  // In real life, this would redirect to provider auth URL.
  // Here we simulate a successful callback with a fake token.

  const fakeToken = `mock_token_${Date.now()}`;
  const fakeProfile = {
    id: `provider_${Date.now()}`,
    name: `${platform} Page`,
    picture: "",
  };

  await db.insert(socialAccounts).values({
    brandId,
    platform,
    accessToken: fakeToken,
    profileData: fakeProfile,
  });

  revalidatePath("/dashboard/accounts");
}

export async function disconnectAccount(accountId: string) {
  // Verify ownership
  // For MVP just delete
  await db.delete(socialAccounts).where(eq(socialAccounts.id, accountId));
  revalidatePath("/dashboard/accounts");
}
