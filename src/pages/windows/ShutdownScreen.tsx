"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function WindowsShutdownScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/");
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center gap-6 h-full bg-black font-segoe">
      <svg width="60" height="60" viewBox="0 0 24 24" fill="white">
        <rect x="1" y="1" width="10" height="10" rx="1" />
        <rect x="13" y="1" width="10" height="10" rx="1" />
        <rect x="1" y="13" width="10" height="10" rx="1" />
        <rect x="13" y="13" width="10" height="10" rx="1" />
      </svg>
      <div className="flex items-center gap-3">
        <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        <span className="text-white/80 text-[15px]">Shutting down</span>
      </div>
    </div>
  );
}
