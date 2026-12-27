"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type PageAnchor = { id: string; label: string };

/** Section menu for a post. Marks the last heading to have passed under the site header. */
export function OnThisPage({ anchors }: { anchors: PageAnchor[] }) {
  const [active, setActive] = useState(anchors[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = anchors.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading !== null && heading.getBoundingClientRect().top <= 140;
      });
      setActive((passed.at(-1) ?? anchors[0])?.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [anchors]);

  return (
    <nav aria-label="On this page">
      <ul className="flex flex-col gap-0.5">
        {anchors.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm leading-snug font-medium transition-colors duration-200",
                id === active ? "bg-accent-wash text-accent" : "text-ink hover:text-accent",
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
