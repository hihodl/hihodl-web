import { Inter_Tight } from "next/font/google";

/** The new site's type: sharp, light weights, no heavy bold (Alex, 23-oct). */
export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
