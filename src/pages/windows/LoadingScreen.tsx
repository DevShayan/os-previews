"use client";

import Image from "next/image";
import windows10 from "../../assets/images/windows-10.png"
import windowsLoader from "../../assets/images/windows-loader.gif"

export default function WindowsLoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-evenly h-full">
      <Image src={windows10} alt="" width={100} height={100} className="size-25" />
      <Image src={windowsLoader} alt="" width={100} height={100} className="size-8" />
    </div>
  );
}
