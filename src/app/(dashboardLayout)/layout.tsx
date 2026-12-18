import React from "react";
import AppSidebar from "@/components/modules/dashboard/AppSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-slate-50/70">
      <AppSidebar />
      <main className="flex-1 min-w-0">
        <div className="p-4 sm:p-6 md:p-8 w-full max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
