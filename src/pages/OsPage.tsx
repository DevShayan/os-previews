"use client";

import Image from "next/image";
import iconWin from "../assets/images/icon_window.png";
import Link from "next/link";

export default function OsPage() {
  return (
    <div className="flex flex-col px-28 py-6 h-full bg-[#1f67b1] font-segoe">
      <h1 className="text-[32px] font-light mb-12">Choose an operating system</h1>
      <div className="flex flex-col gap-6">
        <Tile
          title="Windows 11"
          description="On volume 3"
          icon={
            <Image width={100} height={100} alt="" src={iconWin} />
          }
          href="/windows11/loading"
        />
        <Tile
          title="Ubuntu"
          description="On volume 3"
          icon={
            <Image width={100} height={100} alt="" src={iconWin} />
          }
          href="/windows11/loading"
        />
      </div>
      <div className="flex-1" />
      <h2 className="font-light">Change defaults of choose other options</h2>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Tile(params: {title: string, description?: string, icon: any, href: string}) {
  const { title, description, icon, href } = params;

  return (
    <Link href={href} className="flex gap-2 p-1 max-w-60 focus-visible:ring-1 focus:outline-none cursor-pointer">
      <div className="flex items-center justify-center size-14 bg-[#4da7dc] shrink-0 p-3">
        { icon }
      </div>
      <div className="flex flex-col items-start">
        <h2 className="text-[18px] leading-5 font-light mb-1">{ title }</h2>
        {description && <p className="text-[14px] font-light">{ description }</p>}
      </div>
    </Link>
  );
}
