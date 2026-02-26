"use client";

import React from "react";
import Shuffle from "./Shuffle";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <div className="flex items-center justify-center">
      <Shuffle
        key={title}
        text={title}
        shuffleDirection="right"
        duration={0.35}
        animationMode="evenodd"
        shuffleTimes={1}
        ease="power3.out"
        stagger={0.03}
        threshold={0}
        rootMargin="0px"
        triggerOnce={true}
        triggerOnHover
        respectReducedMotion={true}
        loop={false}
        loopDelay={0}
        tag="h1"
        style={{ color: "#FFFFFF" }}
      />
    </div>
  );
}
