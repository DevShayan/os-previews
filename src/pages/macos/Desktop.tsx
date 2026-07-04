"use client";

import { useCallback, useEffect, useState } from "react";

type MenuItem =
  | { label: string; hasArrow?: boolean; children?: { label: string }[] }
  | { separator: true };

const contextMenuItems: MenuItem[] = [
  { label: "Get Info" },
  { separator: true },
  { label: "Change Desktop Background..." },
  { separator: true },
  { label: "Use Stacks" },
  {
    label: "Sort By", hasArrow: true,
    children: [
      { label: "Name" },
      { label: "Kind" },
      { label: "Date Modified" },
      { label: "Date Added" },
      { label: "Size" },
    ],
  },
  {
    label: "Clean Up By", hasArrow: true,
    children: [
      { label: "Name" },
      { label: "Kind" },
      { label: "Date Modified" },
      { label: "Date Added" },
      { label: "Size" },
    ],
  },
  { label: "Show View Options" },
  { separator: true },
  { label: "New Folder" },
  { label: "Paste" },
];

const desktopIcons = [
  { label: "Macintosh HD" },
  { label: "Applications" },
  { label: "Trash" },
];

const dockIcons = [
  { label: "Finder" },
  { label: "Mail" },
  { label: "Safari" },
  { label: "Music" },
  { label: "Photos" },
  { label: "System Settings" },
];

export default function MacDesktop() {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<number | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const d = new Date();
      const h = d.getHours().toString().padStart(2, "0");
      const m = d.getMinutes().toString().padStart(2, "0");
      setTime(`${h}:${m}`);
    }
    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);

  function handleContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    const x = Math.min(e.clientX, window.innerWidth - 200);
    const y = Math.min(e.clientY, window.innerHeight - 320);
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

  function handleItemClick() {
    closeContextMenu();
  }

  function handleItemEnter(index: number) {
    setActiveSubmenu(index);
  }

  return (
    <div
      className="relative flex flex-col h-full font-[-apple-system,BlinkMacSystemFont,sans-serif] overflow-hidden bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a]"
      onContextMenu={handleContextMenu}
    >
      {/* Menu bar */}
      <div className="flex items-center justify-between h-7 bg-[#1e1e2e]/80 backdrop-blur px-4 text-[13px] text-white/80 shrink-0">
        <div className="flex items-center gap-4">
          <svg width="14" height="14" viewBox="0 0 24 30" fill="currentColor">
            <path d="M19.8 15.5c-.1-2.3 1.2-4.3 3-5.6-1.1-1.6-2.8-2.8-4.8-3.1-2-.3-4.2.6-5.3.8-1.2.2-3-.8-4.9-.8-2.8.1-5.3 1.7-6.8 4.2-2.9 5.1-.7 12.5 2.1 16.6 1.4 2 3 4.3 5.1 4.2 2-.1 2.8-1.3 5.2-1.3s3.1 1.3 5.2 1.2c2.2-.1 3.6-2 5-4 1.5-2.3 2.1-4.5 2.1-4.6.1-.1-4.1-1.6-4.1-5.8zM14.2 4.4C15.3 2.8 15.7.7 15.5 0c-1.5.1-3.3.9-4.4 2.5-1 1.5-1.6 3.6-1.4 5.7 1.7.1 3.2-.7 4.3-2.4z"/>
          </svg>
          <span className="font-semibold">Finder</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Window</span>
          <span>Help</span>
        </div>
        <div className="flex items-center gap-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.67 4H14V2h-4v2H8.33C7.47 4 7 4.47 7 5.33V20.5c0 .83.67 1.5 1.5 1.5h7c.83 0 1.5-.67 1.5-1.5V5.33C17 4.47 16.53 4 15.67 4z"/>
          </svg>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
          </svg>
          <span>{time}</span>
        </div>
      </div>

      {/* Desktop area */}
      <div className="flex-1 p-3" onClick={() => setSelectedIcon(null)}>
        <div className="flex flex-col flex-wrap gap-y-2 gap-x-8 content-start h-full">
          {desktopIcons.map((icon, i) => (
            <div
              key={icon.label}
              onClick={(e) => { e.stopPropagation(); setSelectedIcon(i); }}
              onDoubleClick={() => setSelectedIcon(null)}
              className={`flex flex-col items-center gap-1.5 w-16 p-2 rounded-md cursor-pointer ${
                selectedIcon === i ? "bg-white/10 outline-1 outline-white/20" : ""
              }`}
            >
              <div className="size-12 bg-white/10 rounded-lg flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="opacity-60">
                  <path d="M20 18h-8l-2-2H4V6h16v12zM4 20h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2z"/>
                </svg>
              </div>
              <span className="text-[11px] text-white leading-tight text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {icon.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dock */}
      <div className="flex justify-center shrink-0 pb-1">
        <div className="flex items-end gap-1 px-3 pt-2 pb-1.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10">
          {dockIcons.map((icon) => (
            <div
              key={icon.label}
              className="flex flex-col items-center gap-0.5 w-14 px-1 py-1 rounded-md cursor-pointer hover:bg-white/10"
            >
              <div className="size-9 bg-white/15 rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white" className="opacity-70">
                  <path d="M20 18h-8l-2-2H4V6h16v12z"/>
                </svg>
              </div>
              <span className="text-[9px] text-white/60 truncate w-full text-center">{icon.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Context menu */}
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={closeContextMenu} onContextMenu={(e) => e.preventDefault()} />
          <div
            className="fixed z-50 min-w-44 rounded-lg bg-[#1e1e2e]/90 backdrop-blur-2xl shadow-2xl border border-white/10 py-1 overflow-visible"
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
                    onClick={handleItemClick}
                    className="w-full flex items-center justify-between px-4 py-1 text-[13px] text-white hover:bg-white/10 cursor-default"
                  >
                    <span>{item.label}</span>
                    {item.hasArrow && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9.29 15.88L13.17 12 9.29 8.12a1 1 0 0 1 1.41-1.41l4.59 4.59a1 1 0 0 1 0 1.41L10.7 17.3a1 1 0 0 1-1.41-1.41z" />
                      </svg>
                    )}
                  </button>
                  {activeSubmenu === i && item.children && (
                    <div className="absolute left-full top-0 ml-1 min-w-36 rounded-lg bg-[#1e1e2e]/90 backdrop-blur-2xl shadow-2xl border border-white/10 py-1 z-[60]">
                      {item.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={handleItemClick}
                          className="w-full text-left px-4 py-1 text-[13px] text-white hover:bg-white/10 cursor-default whitespace-nowrap"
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
    </div>
  );
}
