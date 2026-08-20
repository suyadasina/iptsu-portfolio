import Image from "next/image";
import { assets } from "@/lib/assets";

const navigationItems = [
  { label: "How to Commission", href: "#howtocommission" },
  { label: "My arts", href: "#myarts" },
  { label: "Contact", href: "#contact-section" },
  { label: "NhedNhai", href: "#about" },
];

export default function Navigation() {
  return (
    <nav className="absolute top-5 left-0 right-0 z-50 flex items-center justify-center gap-8 px-8 py-5">
      <Image src={assets.logo} alt="iptsu logo" width={120} height={60} />
      {navigationItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="px-4 py-2 text-2xl font-bold whitespace-nowrap transition-opacity hover:opacity-70"
          style={{ color: "#f0d9bf", fontSize: 20 }}
        >
          {item.label}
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
        <Image src={assets.dropdown} alt="Dropdown" width={24} height={24} />
      </div>
    </nav>
  );
}
