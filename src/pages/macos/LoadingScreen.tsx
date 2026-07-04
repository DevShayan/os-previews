"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MacLoadingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/macos/lock");
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center gap-6 h-full bg-black font-[-apple-system,BlinkMacSystemFont,sans-serif]">
      <svg width="80" height="96" viewBox="0 0 24 30" fill="white">
        <path d="M19.8 15.5c-.1-2.3 1.2-4.3 3-5.6-1.1-1.6-2.8-2.8-4.8-3.1-2-.3-4.2.6-5.3.8-1.2.2-3-.8-4.9-.8-2.8.1-5.3 1.7-6.8 4.2-2.9 5.1-.7 12.5 2.1 16.6 1.4 2 3 4.3 5.1 4.2 2-.1 2.8-1.3 5.2-1.3s3.1 1.3 5.2 1.2c2.2-.1 3.6-2 5-4 1.5-2.3 2.1-4.5 2.1-4.6.1-.1-4.1-1.6-4.1-5.8zM14.2 4.4C15.3 2.8 15.7.7 15.5 0c-1.5.1-3.3.9-4.4 2.5-1 1.5-1.6 3.6-1.4 5.7 1.7.1 3.2-.7 4.3-2.4z"/>
      </svg>
      <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full animate-[loading_5s_linear]" />
      </div>
      <span className="text-white/60 text-[13px] tracking-wider font-medium">macOS Tahoe</span>
      <style>{`@keyframes loading { from { width: 0% } to { width: 100% } }`}</style>
    </div>
  );
}
