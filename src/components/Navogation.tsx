"use client";

import Image from "next/image";
import React from "react";

const imgLogo = "/assets/iptsu-logo.svg";
const imgDropdown = "/assets/arrow_drop_down.svg";

export default function Navigation() {
  return (
    <nav className="absolute top-5 left-0 right-0 z-50 flex items-center justify-center gap-8 px-8 py-5">
      <Image src={imgLogo} alt="iptsu logo" width={120} height={60} />
      {["How to Commission", "My arts", "Contact", "NhedNhai"].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
          className="px-4 py-2 text-2xl font-bold whitespace-nowrap transition-opacity hover:opacity-70"
          style={{ color: "#f0d9bf", fontSize: 20 }}
        >
          {item}
        </a>
      ))}
      <div className="flex items-center px-4 py-2 gap-2">
        <span
          className="text-2xl font-bold whitespace-nowrap"
          style={{ color: "#f0d9bf", fontSize: 20 }}
        >
          Language :
        </span>
        <span
          className="text-2xl font-bold"
          style={{ color: "#f0d9bf", fontSize: 20 }}
        >
          ENG
        </span>
        <Image src={imgDropdown} alt="Dropdown" width={24} height={24} />
      </div>
    </nav>
  );
}
