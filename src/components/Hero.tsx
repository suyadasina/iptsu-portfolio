import Image from "next/image";
import { assets } from "@/lib/assets";
import Navigation from "./Navigation";

export default function Hero() {
  return (
    <section className="relative h-[900px] w-full sm:h-[1100px] lg:h-[1300px] xl:h-[1200px]">
      {/* Navigation bar */}
      <Navigation />
      {/* layered backgrounds */}
      <div
        className="absolute overflow-hidden "
        style={{ width: "100%", height: "100%" }}
      >
        <Image
          fill
          src={assets.hero.background}
          alt="Hero Background"
          className="absolute object-cover"
          sizes="100vw"
        />
        <Image
          src={assets.hero.cloudRight}
          alt="CloudRight"
          width={1500}
          height={1700}
          className="absolute right-0 top-0 h-full w-[115%] max-w-none object-cover sm:w-[95%] md:w-[90%] lg:h-auto lg:w-[100%] xl:w-[80%]"
        />
        <Image
          src={assets.hero.cloudLeft}
          alt="CloudLeft"
          width={1500}
          height={1700}
          className="absolute left-0 top-0 h-full w-[115%] max-w-none object-cover sm:w-[95%] md:w-[90%] lg:h-auto lg:w-[120%] xl:w-[80%]"
        />
        <Image
          fill
          src={assets.hero.overlay}
          alt="Hero Background Overlay"
          className="absolute object-cover"
          sizes="200vw"
        />
      </div>

      {/* main character illustration */}
      <div className="absolute z-1 left-[42%] top-50 h-[700] w-[700] -translate-x-1/2 overflow-hidden text-center sm:top-20 sm:left-[47%]  sm:h-[1000] sm:w-[1000] lg:top-20 lg:h-[1200] lg:w-[1200] xl:top-30 xl:h-[1000] xl:w-[1000]">
        <Image
          fill
          src={assets.hero.main}
          alt="hero illustration"
          className="object-contain"
          sizes="(max-width: 640px) 112vw, (max-width: 1024px) 90vw, 70vw"
          loading="eager"
        />
      </div>

      {/* flare overlay */}
      <div className="z-2 pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          fill
          src={assets.hero.flare}
          alt=""
          className="absolute object-cover"
          sizes="100vw"
        />
      </div>

      {/* IPTSU handwriting left */}
      <div className="absolute z-10 left-[27%] top-[15%] -translate-y-1/2 sm:left-[7%] sm:top-[30%] md:left-[10%] md:top-[40%] lg:left-[10%] lg:top-[40%] xl:left-[12%] xl:top-[30%]">
        <p
          style={{
            color: "#f2c28f",
            lineHeight: 1,
          }}
          className="font-handwriting  text-[48px] sm:text-[58px] lg:text-[74px] "
        >
          Iptsu
        </p>
      </div>
      <div className="absolute z-10 left-[36%] top-[27%] -translate-y-1/2 sm:left-[20%] sm:top-[45%] md:left-[28%] md:top-[48%] lg:left-[28%] lg:top-[48%] xl:left-[24%] xl:top-[40%]">
        <p
          style={{
            color: "#f2c28f",
            lineHeight: 1,
          }}
          className="font-handwriting text-[48px] sm:text-[58px] lg:text-[74px] "
        >
          Art
        </p>
      </div>

      {/* Portfolio handwriting right */}
      <div className="absolute z-10 right-[18%] top-[56%] -translate-y-1/2 sm:right-[6%] sm:top-[48%] md:right-[8%] md:top-[50%] lg:right-[8%] lg:top-[50%] xl:right-[12%] xl:top-[40%]">
        <p
          style={{
            color: "#f2c28f",
            lineHeight: 1,
          }}
          className="font-handwriting text-[48px] sm:text-[58px] lg:text-[74px] "
        >
          Portfolio
        </p>
      </div>

      {/* center mini text */}
      <div className="absolute z-10 left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 text-center sm:top-[40%] md:top-[48%] lg:top-[48%] xl:top-[46%]">
        <p
          style={{
            color: "#e8e8e8",
            lineHeight: 1.16,
          }}
          className="text-[20px] sm:text-[24px] lg:text-[25px] "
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
      {/* <div className="absolute right-[3%] top-[62%] -translate-y-1/2 sm:right-[5%] sm:bottom-[30%] md:right-[6%] md:top-[60%] lg:right-[9%] lg:top-[62%] xl:right-[8%] xl:top-[55%]">
        <a
          href="#howtocommission"
          className="inline-flex items-center justify-center rounded-2xl px-2 py-2 text-center transition-opacity hover:opacity-80 sm:px-3 sm:py-3 lg:px-4"
          style={{ background: "rgba(177,135,128,0.5)" }}
        >
          <span
            style={{
              fontWeight: 700,
              color: "#e8e8e8",
              whiteSpace: "nowrap",
            }}
            className="text-[12px] font-bold sm:text-base lg:text-xl"
          >
            COMMISSION ME NOW !
          </span>
        </a>
      </div> */}

      {/* view more */}
      <div className="absolute z-30 left-1/2 top-[70%] flex -translate-x-1/2 -translate-y-1/2 items-center sm:bottom-[20%] lg:top-[80%] xl:top-[60%]">
        <a
          href="#recentpost"
          className="flex items-center gap-1 transition-opacity hover:opacity-70"
        >
          <span
            style={{
              fontWeight: 700,
              color: "#f2c28f",
            }}
            className="text-[14px] font-bold sm:text-base lg:text-xl"
          >
            view more
          </span>
          <Image
            src={assets.dropdown}
            alt=""
            className="h-5 w-5 lg:h-6 lg:w-6"
            width={24}
            height={24}
          />
        </a>
      </div>

      {/* stars 1 */}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="z-10 animate-twinkle absolute left-[12%] top-[77%] h-8 w-8 sm:left-[20%] sm:top-[76%] sm:h-11 sm:w-11 lg:left-[280px] lg:top-[820px] lg:h-[48px] lg:w-[48px] xl:left-[301px] xl:top-[760px] xl:h-[59px] xl:w-[59px]"
      />
      {/* stars 2*/}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="z-10 animate-twinkle absolute left-[4%] top-[63%] h-5 w-5 sm:left-[10%] sm:top-[76%] sm:h-7 sm:w-7 lg:left-[100px] lg:top-[690px] lg:h-[35px] lg:w-[35px] xl:left-[155px] xl:top-[600px] xl:h-[35px] xl:w-[35px]"
      />
      {/* stars 3*/}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="z-10 animate-twinkle absolute bottom-[5%] left-[8%] h-5 w-5 sm:left-[12%] sm:h-7 sm:w-7 lg:left-[80px] lg:top-[1000px] lg:h-[32px] lg:w-[32px] xl:left-[98px] xl:top-[900px] xl:h-[35px] xl:w-[35px]"
      />
      {/* stars 4*/}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="z-10 animate-twinkle absolute right-[8%] top-[65%] h-8 w-8 sm:right-[15%] sm:top-[64%] sm:h-11 sm:w-11 lg:right-[187px] lg:top-[690px] lg:h-[48px] lg:w-[48px] xl:right-[187px] xl:top-[690px] xl:h-[59px] xl:w-[59px]"
      />
      {/* stars 5*/}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="z-10 animate-twinkle absolute bottom-[9%] right-[32%] h-5 w-5 sm:right-[35%] sm:h-7 sm:w-7 lg:right-[379px] lg:top-[840px] lg:h-[35px] lg:w-[35px] xl:right-[379px] xl:top-[840px] xl:h-[35px] xl:w-[35px]"
      />
      {/* stars 6*/}
      <Image
        width={24}
        height={24}
        src={assets.hero.star}
        alt=""
        className="z-10 animate-twinkle absolute bottom-[3%] right-[7%] h-5 w-5 sm:right-[10%] sm:h-7 sm:w-7 lg:right-[128px] lg:top-[960px] lg:h-[35px] lg:w-[35px]"
      />
    </section>
  );
}
