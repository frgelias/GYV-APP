import type { Subscription } from "@/types/db";

export function isSubscriptionActive(subscription?: Subscription | null) {
  if (!subscription) {
    return false;
  }

  if (subscription.status !== "active") {
    return false;
  }

  if (!subscription.current_period_end) {
    return true;
  }

  const periodEnd = new Date(subscription.current_period_end).getTime();
  return Number.isFinite(periodEnd) && periodEnd > Date.now();
}
