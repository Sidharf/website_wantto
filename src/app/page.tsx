"use client";

import React, { useState, useCallback } from "react";
import Header from "@/components/features/header";
import Menu from "@/components/features/menu";
import SocialMedia from "@/components/features/socialmedia";
import Snowglobe from "@/components/features/snowglobe";
import type { StaggeredMenuItem } from "@/components/features/menu/StaggeredMenu";

const titleMap: Record<string, string> = {
  Home: "Hello World",
  About: "About Us",
  Services: "Our Services",
  Contact: "Get In Touch",
};

export default function Home() {
  const [title, setTitle] = useState("Hello World");

  const handleMenuItemClick = useCallback((item: StaggeredMenuItem) => {
    setTitle(titleMap[item.label] || item.label);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#0f0f13]">
      {/* Menu (fixed overlay, top-left) */}
      <Menu onItemClick={handleMenuItemClick} />

      {/* Top bar: Header center + Social right */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between pl-20 pr-8 py-6 pointer-events-none">
        {/* Spacer for left (menu toggle lives in its own fixed layer) */}
        <div className="w-[140px]" />

        {/* Header center */}
        <div className="pointer-events-auto">
          <Header title={title} />
        </div>

        {/* Social right */}
        <div className="pointer-events-auto">
          <SocialMedia />
        </div>
      </div>

      {/* Snowglobe - center of page */}
      <div className="absolute inset-0 flex items-center justify-center pt-16">
        <div className="w-[min(80vw,600px)] h-[min(75vh,600px)]">
          <Snowglobe />
        </div>
      </div>
    </main>
  );
}
