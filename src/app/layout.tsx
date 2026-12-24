import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AWS SBG NSAKCET | Build in the Cloud", template: "%s | AWS SBG NSAKCET" },
  description: "The AWS Student Builder Group at NSAKCET, Hyderabad — learn cloud technology, build projects, and grow together.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
