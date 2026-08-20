"use client";

import Image from "next/image";
import { assets, galleryImages } from "@/lib/assets";
import { useEffect, useRef } from "react";

export default function Explore() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = galleryRef.current;

    if (!container) return;

    const itemCount = galleryImages.length;

    const secondSet = container.children[itemCount] as HTMLElement;

    if (!secondSet) return;

    const setWidth = secondSet.offsetLeft;

    container.scrollLeft = setWidth;

    const handleScroll = () => {
      const currentScroll = container.scrollLeft;

      if (currentScroll < setWidth * 0.5) {
        container.scrollLeft = currentScroll + setWidth;
      }

      if (currentScroll > setWidth * 1.5) {
        container.scrollLeft = currentScroll - setWidth;
      }
    };

    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <section className="relative z-15 min-h-[980px] w-full py-32 sm:min-h-[1100px] sm:py-56 lg:h-[1200px] lg:py-80">
      {/* ── EXPLORE / GALLERY ── */}

      <div className="text-center mb-20">
        <p
          className="text-3xl sm:text-5xl"
          style={{
            fontWeight: 700,
            color: "#fed791",
          }}
        >
          Explore more of my arts
        </p>
      </div>

      {/* Gallery horizontal scroll row */}
      <div
        ref={galleryRef}
        className="flex gap-3 overflow-x-auto px-4 pb-4 sm:gap-4 sm:px-8"
      >
        {[...galleryImages, ...galleryImages, ...galleryImages].map(
          (src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-[260px] w-[260px] flex-shrink-0 overflow-hidden rounded-3xl sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]"
            >
              <Image
                fill
                src={src}
                alt={`gallery artwork ${(i % galleryImages.length) + 1}`}
                className="object-cover"
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 400px"
              />

              <div className="absolute inset-0 rounded-3xl shadow-[inset_0_4px_8.9px_8px_rgba(0,0,0,0.25)]" />
            </div>
          ),
        )}
      </div>

      {/* Instagram button */}
      <div className="flex justify-center px-4 pt-10 sm:pt-14">
        <a
          href="https://instagram.com/iptsuu_u"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full max-w-[400px] items-center gap-3 rounded-2xl px-4 py-3 transition-opacity hover:opacity-80 sm:gap-4 sm:px-6"
          style={{ background: "rgba(255,249,195,0.2)" }}
        >
          <Image
            src={assets.social.instagram}
            alt="Instagram"
            width={24}
            height={24}
          />
          <span
            className="text-base sm:text-2xl"
            style={{
              fontWeight: 700,
              color: "#fff",
              whiteSpace: "nowrap",
            }}
          >
            Go to my Instagram gallery
          </span>
        </a>
      </div>
    </section>
  );
}
