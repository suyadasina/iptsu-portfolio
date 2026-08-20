import Image from "next/image";
import { assets } from "@/lib/assets";
import Navigation from "./Navigation";

export default function Hero() {
  return (
    <section className="relative w-full h-[1200px]">
      {/* Navigation bar */}
      <Navigation />
      {/* layered backgrounds */}
      <div
        className="absolute inset-0"
        style={{ width: "100%", height: "100%" }}
      >
        <Image
          fill
          src={assets.hero.background}
          alt="Hero Background"
          className="absolute object-cover"
          priority
        />
        <Image
          src={assets.hero.cloudRight}
          alt="CloudRight"
          width={1500}
          height={1700}
          className="absolute right-0 top-0 h-auto w-[80%]"
        />
        <Image
          src={assets.hero.cloudLeft}
          alt="CloudLeft"
          width={1500}
          height={1700}
          className="absolute left-0 top-0 h-auto w-[80%]"
        />
        <Image
          fill
          src={assets.hero.overlay}
          alt="Hero Background Overlay"
          className="absolute inset-0 object-cover"
        />
      </div>

      {/* main character illustration */}
      <div className="absolute text-center h-full w-[70%] left-1/2 -translate-x-1/2 overflow-hidden">
        <Image
          fill
          src={assets.hero.main}
          alt="hero illustration"
          className="object-contain"
          style={{ top: 80 }}
          priority
        />
      </div>

      {/* flare overlay */}
      <div className="absolute " style={{ width: "100%", height: "100%" }}>
        <Image
          fill
          src={assets.hero.flare}
          alt=""
          className="absolute object-cover"
        />
      </div>

      {/* IPTSU handwriting left */}
      <div className="absolute left-[10%] top-[30%] -translate-y-1/2">
        <p
          className="font-handwriting"
          style={{
            fontSize: 90,
            color: "#f2c28f",
            lineHeight: 1,
          }}
        >
          Iptsu
        </p>
      </div>
      <div className="absolute left-[25%] top-[40%] -translate-y-1/2">
        <p
          className="font-handwriting"
          style={{
            fontSize: 90,
            color: "#f2c28f",
            lineHeight: 1,
          }}
        >
          Art
        </p>
      </div>

      {/* Portfolio handwriting right */}
      <div className="absolute right-[10%] top-[40%]  -translate-y-1/2">
        <p
          className="font-handwriting"
          style={{
            fontSize: 90,
            color: "#f2c28f",
            lineHeight: 1,
          }}
        >
          Portfolio
        </p>
      </div>

      {/* center mini text */}
      <div className="absolute text-center left-1/2 -translate-x-1/2 top-[48%] -translate-y-1/2">
        <p
          style={{
            fontSize: 30,
            color: "#e8e8e8",
            lineHeight: 1.16,
          }}
        >
          iptsu
          <br />
          art
          <br />
          port
          <br />
          folio
        </p>
      </div>

      {/* commission button */}
      <div className="absolute right-[6%] top-[46%]  -translate-y-1/2">
        <a
          href="#howtocommission"
          className="inline-flex items-center justify-center px-4 py-3 rounded-2xl transition-opacity hover:opacity-80"
          style={{ background: "rgba(177,135,128,0.5)" }}
        >
          <span
            style={{
              fontWeight: 700,
              fontSize: 20,
              color: "#e8e8e8",
              whiteSpace: "nowrap",
            }}
          >
            COMMISSION ME NOW !
          </span>
        </a>
      </div>

      {/* view more */}
      <div className="absolute flex items-center left-1/2 -translate-x-1/2 top-[60%] -translate-y-1/2">
        <a
          href="#recentpost"
          className="flex items-center gap-1 transition-opacity hover:opacity-70"
        >
          <span
            style={{
              fontWeight: 700,
              fontSize: 20,
              color: "#f2c28f",
            }}
          >
            view more
          </span>
          <Image
            src={assets.dropdown}
            alt=""
            style={{ width: 24, height: 24 }}
            width={24}
            height={24}
          />
        </a>
      </div>

      {/* stars */}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="absolute"
        style={{ left: 301, top: 760, width: 59, height: 59 }}
      />
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="absolute"
        style={{ left: 155, top: 640, width: 35, height: 35 }}
      />
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="absolute"
        style={{ left: 98, top: 900, width: 35, height: 35 }}
      />
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="absolute"
        style={{ right: 187, top: 690, width: 59, height: 59 }}
      />
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="absolute"
        style={{ right: 379, top: 840, width: 35, height: 35 }}
      />
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="absolute"
        style={{ right: 128, top: 960, width: 35, height: 35 }}
      />
    </section>
  );
}
