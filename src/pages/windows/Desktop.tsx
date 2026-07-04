"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import deskWall from "../../assets/images/windows/win-desktop.jpeg";
import win11 from "../../assets/images/windows/win-11.png";

type MenuItem =
  | { label: string; hasArrow?: boolean; children?: { label: string }[] }
  | { separator: true };

const contextMenuItems: MenuItem[] = [
  {
    label: "View", hasArrow: true,
    children: [
      { label: "Large icons" },
      { label: "Medium icons" },
      { label: "Small icons" },
      { label: "Auto arrange icons" },
      { label: "Align icons to grid" },
      { label: "Show desktop icons" },
    ],
  },
  {
    label: "Sort by", hasArrow: true,
    children: [
      { label: "Name" },
      { label: "Size" },
      { label: "Item type" },
      { label: "Date modified" },
    ],
  },
  { separator: true },
  { label: "Refresh" },
  { separator: true },
  { label: "Paste" },
  { separator: true },
  { label: "NVIDIA Control Panel" },
  { separator: true },
  { label: "Display settings" },
  { label: "Personalize" },
];

const desktopIcons = [
  { label: "This PC" },
  { label: "Recycle Bin" },
  { label: "User Folder" },
  { label: "Control Panel" },
];

export default function WindowsDesktop() {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<number | null>(null);
  function handleContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    const x = Math.min(e.clientX, window.innerWidth - 210);
    const y = Math.min(e.clientY, window.innerHeight - 280);
    setContextMenu({ x, y });
  }

  const closeContextMenu = useCallback(() => {
    setContextMenu(null);
    setActiveSubmenu(null);
  }, []);

  useEffect(() => {
    if (!contextMenu) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeContextMenu();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [contextMenu, closeContextMenu]);

  function handleItemClick(label: string) {
    closeContextMenu();
  }

  function handleItemEnter(index: number) {
    setActiveSubmenu(index);
  }

  return (
    <div className="relative flex flex-col h-full font-segoe overflow-hidden" onContextMenu={handleContextMenu}>
      <Image src={deskWall} alt="" fill className="object-cover -z-1" />
      {/* Desktop grid */}
      <div className="flex-1 p-3" onClick={() => setSelectedIcon(null)}>
        <div className="flex flex-col flex-wrap gap-y-2 gap-x-8 content-start h-full">
          {desktopIcons.map((icon, i) => (
            <div
              key={icon.label}
              onClick={(e) => { e.stopPropagation(); setSelectedIcon(i); }}
              onDoubleClick={() => { setSelectedIcon(null); }}
              className={`flex flex-col items-center gap-1 w-16 p-2 rounded-md cursor-pointer ${
                selectedIcon === i ? "bg-white/10 outline-1 outline-white/20" : ""
              }`}
            >
              <Image src={win11} alt="" className="size-12 pointer-events-none" />
              <span className="text-[11px] text-white leading-tight text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {icon.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={closeContextMenu} onContextMenu={(e) => e.preventDefault()} />
          <div
            className="fixed z-50 min-w-52 rounded-lg bg-[#1e1e1e]/80 backdrop-blur-xl shadow-2xl border border-white/5 py-1 overflow-visible"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(e) => e.stopPropagation()}
            onMouseLeave={() => setActiveSubmenu(null)}
          >
            {contextMenuItems.map((item, i) => (
              "separator" in item ? (
                <div key={i} className="mx-3 my-1 h-px bg-white/10" />
              ) : (
                <div key={i} className="relative">
                  <button
                    onMouseEnter={() => handleItemEnter(i)}
                    onClick={() => handleItemClick(item.label)}
                    className="w-full flex items-center justify-between px-4 py-1.5 text-[13px] text-white hover:bg-white/10 cursor-default"
                  >
                    <span>{item.label}</span>
                    {item.hasArrow && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9.29 15.88L13.17 12 9.29 8.12a1 1 0 0 1 1.41-1.41l4.59 4.59a1 1 0 0 1 0 1.41L10.7 17.3a1 1 0 0 1-1.41-1.41z" />
                      </svg>
                    )}
                  </button>
                  {activeSubmenu === i && item.children && (
                    <div className="absolute left-full top-0 ml-1 min-w-44 rounded-lg bg-[#1e1e1e]/80 backdrop-blur-xl shadow-2xl border border-white/5 py-1 z-[60]">
                      {item.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => handleItemClick(child.label)}
                          className="w-full text-left px-4 py-1.5 text-[13px] text-white hover:bg-white/10 cursor-default whitespace-nowrap"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            ))}
          </div>
        </>
      )}
      <div className="flex items-center justify-center h-10 bg-[#1a1a1a]/80 backdrop-blur px-3">
        <Image src={win11} alt="" width={100} height={100} className="size-6" />
      </div>
    </div>
  );
}
