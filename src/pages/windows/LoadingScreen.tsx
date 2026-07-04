"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import windows10 from "../../assets/images/windows/windows-10.png"
import windowsLoader from "../../assets/images/windows/windows-loader.gif"

export default function WindowsLoadingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/windows11/lock");
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-evenly h-full">
      <Image src={windows10} alt="" width={100} height={100} className="size-25" />
      <Image src={windowsLoader} alt="" width={100} height={100} className="size-8" />
    </div>
  );
}
