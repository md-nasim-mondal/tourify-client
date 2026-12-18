import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import LoginSuccessToast from "@/components/modules/auth/LoginSuccessToast";
import LogoutSuccessToast from "@/components/modules/auth/LogoutSuccessToast";
import { Suspense } from "react";
import { UserProvider } from "@/context/UserContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tourify — Authentic Local Experiences & Verified Guides",
  description:
    "Discover vetted local guides, real-time tour availability, and thoughtfully planned city experiences worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <UserProvider>
          {children}
          <Toaster richColors position="top-right" />
          <Suspense fallback={null}>
            <LoginSuccessToast />
          </Suspense>
          <Suspense fallback={null}>
            <LogoutSuccessToast />
          </Suspense>
        </UserProvider>
      </body>
    </html>
  );
}
