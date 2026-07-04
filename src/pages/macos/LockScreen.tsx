"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MacTextField from "@/widgets/macos/TextField";

export default function MacLockScreen() {
  const router = useRouter();
  const [isActive, setActive] = useState(false);
  const [password, setPassword] = useState("");

  function handleClick() {
    setActive(true);
  }

  function handleSubmit() {
    router.replace("/macos/desktop");
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Tab" || event.key === "Meta" || isActive) return;
      handleClick();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive]);

  return (
    <div
      onClick={handleClick}
      className="relative flex flex-col items-center justify-center h-full font-[-apple-system,BlinkMacSystemFont,sans-serif] overflow-hidden bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a]"
    >
      <div className={`flex flex-col items-center transition-all duration-700 ${isActive ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}>
        <svg width="80" height="96" viewBox="0 0 24 30" fill="white" className="mb-6 opacity-60">
          <path d="M19.8 15.5c-.1-2.3 1.2-4.3 3-5.6-1.1-1.6-2.8-2.8-4.8-3.1-2-.3-4.2.6-5.3.8-1.2.2-3-.8-4.9-.8-2.8.1-5.3 1.7-6.8 4.2-2.9 5.1-.7 12.5 2.1 16.6 1.4 2 3 4.3 5.1 4.2 2-.1 2.8-1.3 5.2-1.3s3.1 1.3 5.2 1.2c2.2-.1 3.6-2 5-4 1.5-2.3 2.1-4.5 2.1-4.6.1-.1-4.1-1.6-4.1-5.8zM14.2 4.4C15.3 2.8 15.7.7 15.5 0c-1.5.1-3.3.9-4.4 2.5-1 1.5-1.6 3.6-1.4 5.7 1.7.1 3.2-.7 4.3-2.4z"/>
        </svg>
      </div>
      <div className={`flex flex-col items-center gap-3 transition-all duration-700 ${isActive ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
        <div className="size-20 rounded-full bg-white/10 flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="white" className="opacity-60">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <span className="text-white text-xl font-semibold">Dan</span>
        <MacTextField placeholder="Enter password" value={password} onChange={setPassword} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
