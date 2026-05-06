"use client";

import dynamic from "next/dynamic";

const DashboardContent = dynamic(() => import("@/components/DashboardContent"), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-[#05070a]" />
});

export default function Page() {
  return <DashboardContent />;
}
