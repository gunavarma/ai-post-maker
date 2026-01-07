import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  boolean,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// 1. USERS (Extends Supabase auth.users)
export const users = pgTable("users", {
  id: text("id").primaryKey().notNull(), // Stores Clerk User ID
  email: text("email").notNull(),
  fullName: text("full_name"),
  subscriptionTier: text("subscription_tier").default("free"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  brands: many(brands),
}));

// 2. BRANDS (Multi-brand support)
export const brands = pgTable("brands", {
  id: uuid("id").defaultRandom().primaryKey().notNull(),
  userId: text("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  voiceSettings: jsonb("voice_settings")
    .$type<{ tone?: string; emojis?: boolean; style?: string }>()
    .default({}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const brandsRelations = relations(brands, ({ one, many }) => ({
  user: one(users, {
    fields: [brands.userId],
    references: [users.id],
  }),
  socialAccounts: many(socialAccounts),
  posts: many(posts),
}));

// 3. SOCIAL ACCOUNTS
export const socialAccounts = pgTable("social_accounts", {
  id: uuid("id").defaultRandom().primaryKey().notNull(),
  brandId: uuid("brand_id")
    .references(() => brands.id, { onDelete: "cascade" })
    .notNull(),
  platform: text("platform").notNull(), // 'linkedin', 'facebook', 'instagram'
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token"),
  expiresAt: timestamp("expires_at"),
  profileData: jsonb("profile_data"), // { id, name, picture }
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const socialAccountsRelations = relations(socialAccounts, ({ one }) => ({
  brand: one(brands, {
    fields: [socialAccounts.brandId],
    references: [brands.id],
  }),
}));

// 4. POSTS
export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey().notNull(),
  brandId: uuid("brand_id")
    .references(() => brands.id, { onDelete: "cascade" })
    .notNull(),
  content: text("content").notNull(),
  mediaUrls: text("media_urls").array(),
  platform: text("platform").notNull(),
  status: text("status").default("draft"), // 'draft', 'scheduled', 'published', 'failed'
  scheduledAt: timestamp("scheduled_at"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const postsRelations = relations(posts, ({ one }) => ({
  brand: one(brands, {
    fields: [posts.brandId],
    references: [brands.id],
  }),
}));
