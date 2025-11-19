"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type PopoverProps = {
  trigger: React.ReactNode;
  children: React.ReactNode; // panel content
  align?: "left" | "right";
};

export default function Popover({ trigger, children, align = "left" }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  // Compute and update panel coordinates relative to viewport
  const updatePosition = () => {
    const t = triggerRef.current;
    const p = panelRef.current;
    if (!t) return;
    const rect = t.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const desiredWidth = Math.min(600, Math.floor(viewportWidth * 0.9));
    let left = rect.left;
    if (align === "right") {
      left = rect.right - desiredWidth;
    }
    // Constrain within viewport
    left = Math.max(8, Math.min(left, viewportWidth - desiredWidth - 8));
    const top = rect.bottom + 8; // place just below trigger
    setCoords({ top, left });
    if (p) {
      p.style.width = `${desiredWidth}px`;
    }
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
    function onClick(e: MouseEvent) {
      if (!rootRef.current) return;
      const target = e.target as Node;
      const panelEl = panelRef.current;
      if (panelEl && panelEl.contains(target)) return; // allow clicks inside panel
      if (!rootRef.current.contains(target)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Reposition on open, scroll, and resize
  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const onScroll = () => updatePosition();
    const onResize = () => updatePosition();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, align]);

  return (
    <div
      ref={rootRef}
      className={`popover-container ${open ? "open" : ""}`}
      onMouseEnter={() => {
        if (closeTimer.current) { window.clearTimeout(closeTimer.current); closeTimer.current = null; }
        setOpen(true);
      }}
      onMouseLeave={() => {
        // small delay to allow moving pointer into the floating panel
        closeTimer.current = window.setTimeout(() => setOpen(false), 250);
      }}
    >
      <div
        className="popover-trigger"
        ref={triggerRef}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded={open}
  onClick={() => setOpen((v) => !v)}
  onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen((v) => !v); } }}
      >
        {trigger}
      </div>

      {open && typeof document !== "undefined" && createPortal(
        <div
          ref={panelRef}
          className={`popover-panel open ${align === "right" ? "align-right" : ""}`}
          role="dialog"
          aria-modal={false}
          style={{ position: "fixed", top: coords.top, left: coords.left }}
          onMouseEnter={() => {
            if (closeTimer.current) { window.clearTimeout(closeTimer.current); closeTimer.current = null; }
          }}
          onMouseLeave={() => {
            closeTimer.current = window.setTimeout(() => setOpen(false), 250);
          }}
        >
          {children}
        </div>,
        document.body
      )}
    </div>
  );
}
