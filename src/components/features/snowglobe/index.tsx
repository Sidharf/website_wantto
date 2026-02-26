"use client";

import React from "react";
import dynamic from "next/dynamic";

const SnowGlobeScene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
    </div>
  ),
});

export default function Snowglobe() {
  return (
    <div className="relative h-full w-full">
      <SnowGlobeScene />
    </div>
  );
}
