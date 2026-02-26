"use client";

import React from "react";

const socials = [
  { label: "X", href: "https://x.com", icon: "𝕏" },
  { label: "GitHub", href: "https://github.com", icon: "⌘" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "in" },
];

export default function SocialMedia() {
  return (
    <nav className="flex items-center gap-5" aria-label="Social links">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="group flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors duration-300 hover:text-[#8B6DFF]"
        >
          <span className="text-base opacity-80 transition-opacity duration-300 group-hover:opacity-100">
            {s.icon}
          </span>
          <span className="hidden sm:inline">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
