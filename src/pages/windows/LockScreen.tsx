"use client";

import Image from "next/image";
import lockWall from "../../assets/images/win-lock.jpg"
import { useState } from "react";
import WindowsTextField from "@/widgets/windows/TextField";

export default function WindowsLockScreen() {
  const [ isPassScreenActive, setPassScreenActive ] = useState(true);

  function handleClick() {
    // setPassScreenActive((prev) => !prev);
  }

  return (
    <div onClick={handleClick} className="relative flex flex-col items-center h-full font-segoe overflow-hidden">
      <Image src={lockWall} alt="" fill className={`object-cover -z-1 transition-discrete duration-300 ${isPassScreenActive && "blur-lg scale-106"}`} />
      <div className={`absolute flex flex-col items-center pt-16 transition-discrete duration-300 ${isPassScreenActive && "-mt-64"}`}>
        <h2 className="text-[64px] font-semibold">10:26</h2>
        <span className="-mt-2">Monday, March 27</span>
      </div>
      <div className={`flex flex-col items-center justify-center h-full transition-opacity duration-300 ${isPassScreenActive ? "opacity-100" : "opacity-0"}`}>
        <div className="size-36 rounded-full bg-white/10"></div>
        <span className="text-[24px] mb-2">Dan</span>
        <WindowsTextField
          placeholder="Password"
        />
      </div>
    </div>
  );
}
