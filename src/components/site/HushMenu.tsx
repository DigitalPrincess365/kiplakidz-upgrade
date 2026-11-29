import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const LINKS = [
  { to: "/", label: "Home", index: "01" },
  { to: "/chronicle", label: "The Chronicle", index: "02" },
  { to: "/atelier", label: "The Atelier", index: "03" },
  { to: "/reflection", label: "The Reflection", index: "04" },
] as const;

export function HushMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="label relative z-50 cursor-pointer py-2 text-obsidian"
        aria-expanded={open}
        aria-controls="hush-menu"
      >
        [ {open ? "Close" : "Menu"} ]
      </button>

      <div
        id="hush-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-petal px-6 pt-24 pb-10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-12 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <nav className="flex flex-col">
          {LINKS.map((link, position) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="group flex items-baseline gap-4 border-t border-obsidian/15 py-5 md:py-6"
              style={{
                transitionDelay: `${120 + position * 60}ms`,
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(20px)",
                transitionProperty: "opacity, transform",
                transitionDuration: "700ms",
              }}
            >
              <span className="label text-obsidian/50">{link.index}</span>
              <span className="display text-4xl text-obsidian transition-transform duration-500 group-hover:translate-x-2 md:text-6xl">
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm text-obsidian/60 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xs leading-relaxed">
            A personal archive of small days, kept the way diaries used to be kept.
          </p>
          <p className="label">Est. MMXXVI</p>
        </div>
      </div>
    </>
  );
}
