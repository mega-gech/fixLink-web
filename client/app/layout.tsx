import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./styles.css";

export const metadata: Metadata = {
  title: {
    default: "FixLink | Trusted Repair & Maintenance Services in Addis Ababa",
    template: "%s",
  },
  description:
    "Connect with vetted plumbers, electricians, appliance technicians, and phone repair specialists across Addis Ababa. Compare transparent ETB offers and track bookings with confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F8FAFC] text-[#1E293B] antialiased">
        {children}
      </body>
    </html>
  );
}
