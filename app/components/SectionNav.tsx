"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = { id: string; label: string };

// Must match .section-nav-wrapper's sticky `top` in globals.css — used to tell
// whether the sidebar's current fixed vertical position still overlaps the
// gray hero container (#hero-container). While it does, the sidebar stays
// hidden instead of floating over the title, it only appears once the user
// has scrolled past that top area.
const SIDEBAR_TOP_PX = 120;

export function SectionNav({ items }: { items: NavItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const [isOverBand, setIsOverBand] = useState(true);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const band = document.getElementById("hero-container");
    if (!band) {
      setIsOverBand(false);
      return;
    }

    function checkBand() {
      const rect = band!.getBoundingClientRect();
      setIsOverBand(rect.bottom > SIDEBAR_TOP_PX);
    }

    checkBand();
    window.addEventListener("scroll", checkBand, { passive: true });
    window.addEventListener("resize", checkBand);
    return () => {
      window.removeEventListener("scroll", checkBand);
      window.removeEventListener("resize", checkBand);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Case study sections"
      style={{
        opacity: isOverBand ? 0 : 1,
        visibility: isOverBand ? "hidden" : "visible",
        transition: "opacity 0.2s ease",
      }}
    >
      <Link
        href="/#work"
        style={{
          fontSize: 14,
          letterSpacing: "0.02em",
          color: "#6e6e6e", // 4.9:1 on the off-white background
          textDecoration: "none",
          display: "block",
          marginBottom: 24,
        }}
      >
        Back
      </Link>
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                style={{
                  fontSize: 14,
                  letterSpacing: "0.02em",
                  // Natalie's menu fades inactive items. Her 32% gray fails contrast,
                  // so inactive uses #6e6e6e (4.9:1) and the active item goes dark
                  // and medium weight, so it's not marked by color alone.
                  color: isActive ? "var(--text)" : "#6e6e6e",
                  fontWeight: isActive ? 500 : 400,
                  textDecoration: "none",
                  display: "block",
                }}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
