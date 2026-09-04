"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import deskWall from "../../assets/images/windows/win-desktop.jpeg";
import win11 from "../../assets/images/windows/win-11.png";

type MenuItem =
  | { label: string; hasArrow?: boolean; children?: { label: string }[] }
  | { separator: true };

type PinnedApp = {
  label: string;
  color: string;
  svg: React.ReactNode;
};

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

const pinnedApps: PinnedApp[] = [
  {
    label: "Edge",
    color: "#0078D4",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#0078D4" />
        <path d="M8 16c0-3 2-6 6-6 2 0 3.5 1 4 2.5-1-3-3.5-5.5-7-5.5C7.5 7 5 10 5 13.5c0 3 2 5.5 5 5.5 2.5 0 4-1 5-2.5H8z" fill="white" />
      </svg>
    ),
  },
  {
    label: "File Explorer",
    color: "#FFB900",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 7V17C3 18.1 3.9 19 5 19H19C20.1 19 21 18.1 21 17V9C21 7.9 20.1 7 19 7H11L9 5H5C3.9 5 3 5.9 3 7Z" fill="#FFB900" />
        <path d="M3 9H21V17C21 18.1 20.1 19 19 19H5C3.9 19 3 18.1 3 17V9Z" fill="#FFC83D" />
      </svg>
    ),
  },
  {
    label: "Word",
    color: "#2B579A",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#2B579A" />
        <path d="M7 8L10 16L12 11L14 16L17 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Excel",
    color: "#217346",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#217346" />
        <path d="M8 8L16 16M16 8L8 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "PowerPoint",
    color: "#B7472A",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#B7472A" />
        <rect x="8" y="7" width="8" height="10" rx="1" stroke="white" strokeWidth="1.5" fill="none" />
        <circle cx="12" cy="15" r="1.5" fill="white" />
      </svg>
    ),
  },
  {
    label: "Outlook",
    color: "#0078D4",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="#0078D4" />
        <path d="M3 7L12 13L21 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Settings",
    color: "#444",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7z" stroke="white" strokeWidth="1.5" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="white" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Photos",
    color: "#FF8C00",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#FF8C00" />
        <circle cx="8.5" cy="8.5" r="2" fill="white" />
        <path d="M3 16L8 11L12 15L16 10L21 16V17C21 18.1 20.1 19 19 19H5C3.9 19 3 18.1 3 17V16Z" fill="white" opacity="0.5" />
      </svg>
    ),
  },
  {
    label: "Terminal",
    color: "#4D4D4D",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#4D4D4D" />
        <path d="M7 9L10 12L7 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 15H17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function WindowsDesktop() {
  const router = useRouter();
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<number | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApps = useMemo(() => {
    if (!searchQuery) return pinnedApps;
    return pinnedApps.filter((app) =>
      app.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  function handleContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    if (startMenuOpen) setStartMenuOpen(false);
    const x = Math.min(e.clientX, window.innerWidth - 210);
    const y = Math.min(e.clientY, window.innerHeight - 280);
    setContextMenu({ x, y });
  }

  const closeContextMenu = useCallback(() => {
    setContextMenu(null);
    setActiveSubmenu(null);
  }, []);

  function toggleStartMenu() {
    setStartMenuOpen((prev) => {
      if (!prev) closeContextMenu();
      return !prev;
    });
    setSearchQuery("");
  }

  useEffect(() => {
    if (!contextMenu && !startMenuOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeContextMenu();
        setStartMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [contextMenu, startMenuOpen, closeContextMenu]);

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
      <div className="flex-1 p-3" onClick={() => { setSelectedIcon(null); if (startMenuOpen) setStartMenuOpen(false); }}>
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

      {/* Context menu */}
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

      {/* Start Menu */}
      {startMenuOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setStartMenuOpen(false)} />
          <div
            className="fixed z-50 w-[580px] rounded-xl bg-[#1e1e1e]/80 backdrop-blur-xl shadow-2xl border border-white/5 overflow-hidden"
            style={{ bottom: 48, left: "50%", transform: "translateX(-50%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-white/5 border border-white/10">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder="Type here to search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="flex-1 bg-transparent text-[13px] text-white placeholder-white/40 outline-none"
                />
              </div>
            </div>

            {/* Pinned apps */}
            <div className="px-4 pt-2 pb-1">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] text-white/60">Pinned</span>
                <button className="text-[12px] text-white/40 hover:text-white/60">All apps &gt;</button>
              </div>
              <div className="grid grid-cols-6 gap-1">
                {filteredApps.map((app) => (
                  <button
                    key={app.label}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-white/10 cursor-default"
                  >
                    <div className="size-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: app.color + "22" }}>
                      {app.svg}
                    </div>
                    <span className="text-[11px] text-white truncate w-full text-center">{app.label}</span>
                  </button>
                ))}
                {filteredApps.length === 0 && (
                  <div className="col-span-6 py-6 text-center text-[13px] text-white/40">No results found</div>
                )}
              </div>
            </div>

            {/* Recommended */}
            <div className="px-4 pt-2 pb-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] text-white/60">Recommended</span>
                <button className="text-[12px] text-white/40 hover:text-white/60">More &gt;</button>
              </div>
              <div className="py-4 text-center text-[12px] text-white/30">No recent items</div>
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
              <div className="flex items-center gap-3 cursor-default">
                <div className="size-8 rounded-full bg-white/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" opacity="0.6">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </div>
                <span className="text-[13px] text-white/80">User</span>
              </div>
              <button
                onClick={() => { setStartMenuOpen(false); router.push("/windows11/shutdown"); }}
                className="p-2 rounded-md hover:bg-white/10 cursor-default"
                title="Shut down"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M12 3v9" />
                  <path d="M18.36 6.64A9 9 0 1 1 5.64 6.64" />
                </svg>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Taskbar */}
      <div className="flex items-center justify-center h-10 bg-[#1a1a1a]/80 backdrop-blur px-3">
        <button
          onClick={toggleStartMenu}
          className={`p-1.5 rounded-md transition-colors ${startMenuOpen ? "bg-white/10" : "hover:bg-white/5"}`}
        >
          <Image src={win11} alt="" width={100} height={100} className="size-6" />
        </button>
      </div>
    </div>
  );
}
