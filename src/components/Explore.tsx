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
    <section className="relative h-[1200px] w-full py-80">
      {/* ── EXPLORE / GALLERY ── */}

      <div className="text-center mb-20">
        <p
          className="text-5xl"
          style={{
            fontWeight: 700,
            color: "#fed791",
          }}
        >
          Explore more of my arts
        </p>
      </div>

      {/* Gallery horizontal scroll row */}
      <div ref={galleryRef} className="flex gap-4 overflow-x-auto px-8 pb-4">
        {[...galleryImages, ...galleryImages, ...galleryImages].map(
          (src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-[400px] w-[400px] flex-shrink-0 overflow-hidden rounded-3xl"
            >
              <Image
                fill
                src={src}
                alt={`gallery artwork ${(i % galleryImages.length) + 1}`}
                className="object-cover"
              />

              <div className="absolute inset-0 rounded-3xl shadow-[inset_0_4px_8.9px_8px_rgba(0,0,0,0.25)]" />
            </div>
          ),
        )}
      </div>

      {/* Instagram button */}
      <div className="flex justify-center" style={{ marginTop: 56 }}>
        <a
          href="https://instagram.com/iptsuu_u"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 px-6 py-3 rounded-2xl transition-opacity hover:opacity-80"
          style={{ background: "rgba(255,249,195,0.2)", width: 400 }}
        >
          <Image src={assets.social.instagram} alt="Instagram" width={24} height={24} />
          <span
            className="text-2xl"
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
