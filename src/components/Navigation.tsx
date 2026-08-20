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
    <nav className="absolute z-60 left-0 right-0 top-3 z-50 flex items-center justify-start gap-2 overflow-x-auto px-4 py-3 sm:top-5 sm:gap-4 sm:px-6 sm:py-5 lg:justify-center lg:gap-8 lg:px-8">
      <div className="relative h-9 w-[72px] shrink-0 sm:h-12 sm:w-24 lg:h-[60px] lg:w-[120px]">
        <Image
          src={assets.logo}
          alt="iptsu logo"
          fill
          sizes="(max-width: 640px) 72px, (max-width: 1024px) 96px, 120px"
          className="object-contain"
        />
      </div>
      {navigationItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="shrink-0 whitespace-nowrap px-2 py-2 text-[13px] font-bold transition-opacity hover:opacity-70 sm:px-3 sm:text-base lg:px-4 lg:text-xl"
          style={{ color: "#f0d9bf" }}
        >
          {item.label}
        </a>
      ))}
      <div className="flex shrink-0 items-center gap-1 px-2 py-2 sm:gap-2 sm:px-3 lg:px-4">
        <span
          className="whitespace-nowrap text-[13px] font-bold sm:text-base lg:text-xl"
          style={{ color: "#f0d9bf" }}
        >
          Language :
        </span>
        <span
          className="text-[13px] font-bold sm:text-base lg:text-xl"
          style={{ color: "#f0d9bf" }}
        >
          ENG
        </span>
        <Image
          src={assets.dropdown}
          alt="Dropdown"
          width={24}
          height={24}
          className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6"
        />
      </div>
    </nav>
  );
}
