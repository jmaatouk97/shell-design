import { useEffect, useRef, useState, type ReactNode } from "react";

/** Lightweight click-outside dropdown used by the hub menus. */
export function Dropdown({
  trigger,
  children,
  align = "right",
}: {
  trigger: (open: boolean, toggle: () => void) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="pop-anchor" ref={ref}>
      {trigger(open, () => setOpen((o) => !o))}
      {open && (
        <div className={`pop-menu${align === "left" ? " left" : ""}`}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export function cx(...values: Array<string | false | undefined | null>): string {
  return values.filter(Boolean).join(" ");
}
