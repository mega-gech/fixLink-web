
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./styles.css";

// Page metadata
export const metadata: Metadata = {
  title: "FixLink | Local repairs, made simple",
  description:
    "Find trusted repair and maintenance providers in Addis Ababa.",
};

// Root layout component
export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
