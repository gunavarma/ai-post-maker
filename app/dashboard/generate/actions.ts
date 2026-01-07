"use server";

import { db } from "@/db/drizzle";
import { posts, brands } from "@/db/schema";
import { createClient } from "@/lib/supabase/server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Helper
async function getBrandId() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const userBrands = await db
    .select()
    .from(brands)
    .where(eq(brands.userId, user.id))
    .limit(1);
  if (userBrands.length === 0) return null;
  return userBrands[0].id;
}

export async function generatePostsAction(
  topic: string,
  tone: string,
  platforms: string[]
) {
  // MOCK AI GENERATION
  // In production, call OpenAI/Gemini here

  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay

  const results: Record<string, string> = {};

  if (platforms.includes("linkedin")) {
    results[
      "linkedin"
    ] = `🚀 **${topic}**\n\nIn today's rapidly evolving landscape, it's crucial to stay ahead. Here are my thoughts on why ${tone.toLowerCase()} approaches matter.\n\n👇 What do you think? Let's discuss in the comments.\n\n#Innovation #Growth #ThoughtLeadership`;
  }

  if (platforms.includes("facebook")) {
    results[
      "facebook"
    ] = `Hey everyone! 👋 wanted to share some thoughts on ${topic}. It's super interesting how this impacts our daily work.\n\nLet me know your thoughts! 👇`;
  }

  if (platforms.includes("instagram")) {
    results[
      "instagram"
    ] = `✨ ${topic} ✨\n\nDouble tap if you agree! 💖\n\n.\n.\n.\n#Inspiration #DailyGrind #Motivation`;
  }

  return results;
}

export async function savePostAction(
  content: string,
  platform: string,
  scheduledDate?: string
) {
  const brandId = await getBrandId();
  if (!brandId) redirect("/login");

  await db.insert(posts).values({
    brandId,
    content,
    platform,
    status: scheduledDate ? "scheduled" : "draft",
    scheduledAt: scheduledDate ? new Date(scheduledDate) : null,
  });

  revalidatePath("/dashboard/calendar");
  // We don't redirect here so user can save multiple
  return { success: true };
}
