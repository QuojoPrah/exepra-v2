import "server-only";
import { cache } from "react";
import { db } from "@/lib/db";
import { SMALL_BUSINESS_DEFAULT } from "@/lib/business";

export const getStoreSettings = cache(async () => {
  const existing = await db.storeSettings.findUnique({ where: { id: "store" } });
  if (existing) return existing;
  try {
    // First run on an empty database: create the singleton with neutral defaults.
    return await db.storeSettings.create({ data: { id: "store", announcements: [], smallBusiness: SMALL_BUSINESS_DEFAULT } });
  } catch (err) {
    // Several requests (or parallel prerender workers) may race to create it.
    if ((err as { code?: string }).code === "P2002") {
      return db.storeSettings.findUniqueOrThrow({ where: { id: "store" } });
    }
    throw err;
  }
});

export const getShippingRules = cache(async () =>
  db.shippingRate.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
);

export { siteUrl } from "@/lib/site";

export function integrationStatus() {
  return {
    database: Boolean(process.env.DATABASE_URL),
    auth: Boolean(process.env.BETTER_AUTH_SECRET),
    stripe: Boolean(process.env.STRIPE_SECRET_KEY),
    stripeWebhook: Boolean(process.env.STRIPE_WEBHOOK_SECRET),
    stripeMode: process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_") ? "live" : "test",
    email: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM),
    imageStorage: Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET),
    analytics: Boolean(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN),
  };
}
