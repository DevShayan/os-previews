"use client";

import Image from "next/image";
import iconWin from "../assets/images/windows/icon_window.png";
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
        <Tile
          title="macOS Tahoe"
          description="On volume 2"
          icon={
            <svg width="100" height="100" viewBox="0 0 24 30" fill="white">
              <path d="M19.8 15.5c-.1-2.3 1.2-4.3 3-5.6-1.1-1.6-2.8-2.8-4.8-3.1-2-.3-4.2.6-5.3.8-1.2.2-3-.8-4.9-.8-2.8.1-5.3 1.7-6.8 4.2-2.9 5.1-.7 12.5 2.1 16.6 1.4 2 3 4.3 5.1 4.2 2-.1 2.8-1.3 5.2-1.3s3.1 1.3 5.2 1.2c2.2-.1 3.6-2 5-4 1.5-2.3 2.1-4.5 2.1-4.6.1-.1-4.1-1.6-4.1-5.8zM14.2 4.4C15.3 2.8 15.7.7 15.5 0c-1.5.1-3.3.9-4.4 2.5-1 1.5-1.6 3.6-1.4 5.7 1.7.1 3.2-.7 4.3-2.4z"/>
            </svg>
          }
          href="/macos/loading"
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
