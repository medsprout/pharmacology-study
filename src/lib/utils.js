import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** shadcn/ui class helper: merge conditional classes without Tailwind conflicts. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
