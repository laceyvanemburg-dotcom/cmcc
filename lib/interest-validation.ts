export const livestockTypes = ["Cattle", "Sheep"] as const;
export const preferredSexes = ["Heifer", "Bull", "Steer", "Ewe", "Ram", "Wether", "No preference"] as const;
export const purchaseTimeframes = ["As soon as available", "Spring 2027", "Within 6 months", "6–12 months", "More than a year", "Just exploring"] as const;
export const interestStatuses = ["New", "Contacted", "Matched", "Closed"] as const;
export type InterestStatus = typeof interestStatuses[number];
export type InterestInput = {
  id: string;
  name: string;
  email: string;
  phone: string;
  livestock: typeof livestockTypes[number];
  preferredSex: typeof preferredSexes[number];
  timeframe: typeof purchaseTimeframes[number];
  notes: string;
};

export function validateInterest(value: unknown): InterestInput | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const limits = { id: 36, name: 120, email: 254, phone: 40, livestock: 10, preferredSex: 20, timeframe: 40, notes: 3000 };
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof data[field] !== "string" || (data[field] as string).length > limit) return null;
  }
  const input = Object.fromEntries(Object.keys(limits).map((field) => [field, (data[field] as string).trim()])) as InterestInput;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id)) return null;
  if (!input.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return null;
  if (!livestockTypes.includes(input.livestock) || !preferredSexes.includes(input.preferredSex) || !purchaseTimeframes.includes(input.timeframe)) return null;
  const allowed = input.livestock === "Cattle" ? ["Heifer", "Bull", "Steer", "No preference"] : ["Ewe", "Ram", "Wether", "No preference"];
  return allowed.includes(input.preferredSex) ? input : null;
}
