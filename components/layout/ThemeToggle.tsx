"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

/**
 * Light / dark / system switcher.
 *
 * Both icons are always rendered and CSS reveals one, so the button's markup
 * is identical on the server and the client - reading `theme` during render
 * would cause a hydration mismatch, since the resolved theme is only known in
 * the browser.
 *
 * A hand-rolled menu rather than Radix DropdownMenu: this toggle sits in the
 * header of every page, and Radix (with its popper and portal) was the single
 * largest app-owned chunk on each of them, for a three-item list.
 */
export default function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    // Move focus into the menu, onto the current choice if there is one.
    const current = OPTIONS.findIndex((option) => option.value === theme);
    itemRefs.current[Math.max(current, 0)]?.focus();

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
    // `theme` is deliberately read only when the menu opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const onMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = itemRefs.current;
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus();
  };

  return (
    <div className="relative" ref={containerRef}>
      <Button
        ref={triggerRef}
        variant="outline"
        size="icon"
        aria-label="Change colour theme"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Sun
          suppressHydrationWarning
          aria-hidden
          className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
        />
        <Moon
          suppressHydrationWarning
          aria-hidden
          className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
        />
      </Button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label="Colour theme"
          onKeyDown={onMenuKeyDown}
          className="animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 absolute right-0 z-50 mt-1 min-w-32 origin-top-right rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
        >
          {OPTIONS.map((option, index) => (
            <button
              key={option.value}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={theme === option.value}
              tabIndex={-1}
              onClick={() => {
                setTheme(option.value);
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              className="flex w-full cursor-default items-center rounded-sm px-2 py-1.5 text-left text-sm outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
