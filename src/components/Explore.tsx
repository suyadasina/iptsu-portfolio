"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const imgInstagram = "/assets/IG-logo.svg";
const imgGallery1 = "/assets/gallery/imggallery1.jpg";
const imgGallery2 = "/assets/gallery/imggallery2.jpg";
const imgGallery3 = "/assets/gallery/imggallery3.jpg";
const imgGallery4 = "/assets/gallery/imggallery4.jpg";
const imgGallery5 = "/assets/gallery/imggallery5.jpg";
const imgGallery6 = "/assets/gallery/imggallery6.jpg";
const imgGallery7 = "/assets/gallery/imggallery7.jpg";
const imgGallery8 = "/assets/gallery/imggallery8.jpg";
const imgGallery9 = "/assets/gallery/imggallery9.jpg";

const galleryImages = [
  imgGallery1,
  imgGallery2,
  imgGallery3,
  imgGallery4,
  imgGallery5,
  imgGallery6,
  imgGallery7,
  imgGallery8,
  imgGallery9,
];

export default function Explore() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = galleryRef.current;

    if (!container) return;

    const itemCount = galleryImages.length;

    // ตำแหน่งเริ่มต้นของชุดที่ 2
    const secondSet = container.children[itemCount] as HTMLElement;

    if (!secondSet) return;

    const setWidth = secondSet.offsetLeft;

    // เริ่มตรงกลาง
    container.scrollLeft = setWidth;

    const handleScroll = () => {
      const currentScroll = container.scrollLeft;

      // ถ้าเลื่อนไปทางซ้ายมากเกินไป
      if (currentScroll < setWidth * 0.5) {
        container.scrollLeft = currentScroll + setWidth;
      }

      // ถ้าเลื่อนไปทางขวามากเกินไป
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
    <section className="relative w-full w-full h-[1200px] py-80">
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
              key={i}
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
          <Image src={imgInstagram} alt="Instagram" width={24} height={24} />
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
