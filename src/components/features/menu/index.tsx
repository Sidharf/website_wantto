"use client";

import React from "react";
import StaggeredMenu, { StaggeredMenuItem } from "./StaggeredMenu";

const menuItems: StaggeredMenuItem[] = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "About", ariaLabel: "Learn about us", link: "/about" },
  { label: "Services", ariaLabel: "View our services", link: "/services" },
  { label: "Contact", ariaLabel: "Get in touch", link: "/contact" },
];

interface MenuProps {
  onItemClick?: (item: StaggeredMenuItem) => void;
}

export default function Menu({ onItemClick }: MenuProps) {
  return (
    <StaggeredMenu
      position="left"
      items={menuItems}
      displaySocials={false}
      displayItemNumbering={true}
      menuButtonColor="#ffffff"
      openMenuButtonColor="#000"
      changeMenuColorOnOpen={true}
      colors={["#B19EEF", "#5227FF"]}
      accentColor="#8B6DFF"
      isFixed={true}
      onItemClick={onItemClick}
    />
  );
}
