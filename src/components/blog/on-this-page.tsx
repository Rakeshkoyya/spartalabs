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
      <ul className="border-hairline border-l">
        {anchors.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors duration-200",
                id === active
                  ? "border-accent text-ink font-medium"
                  : "text-muted hover:text-ink border-transparent",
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
