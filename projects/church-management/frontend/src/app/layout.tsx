import type { Metadata } from "next";
import type { ReactNode } from "react";

import { inter, plusJakartaSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Church Administration System",
    template: "%s | Church Administration System",
  },
  description: "Church Administration & Operations Management System",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
