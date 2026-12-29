import type { NextConfig } from "next";

// The build loads every route, and the booking ones refuse to load without their keys.
// While online booking is off middleware.ts blocks them, so a project without those keys
// can still build. Real values always win.
if (process.env.NEXT_PUBLIC_ONLINE_BOOKING !== "on") {
  process.env.STRIPE_SECRET_KEY ||= "booking-is-off";
  process.env.NEXT_PUBLIC_SUPABASE_URL ||= "https://booking-is-off.invalid";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||= "booking-is-off";
  process.env.SUPABASE_SERVICE_ROLE_KEY ||= "booking-is-off";
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
