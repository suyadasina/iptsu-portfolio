import Image from "next/image";
import { assets } from "@/lib/assets";

export default function Contact() {
  return (
    <section
      id="contact-section"
      className="relative min-h-[1050px] w-full overflow-visible py-20 sm:h-[1800px] lg:h-[1800px] xl:h-[900px]"
    >
      {/* flare bg */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={assets.hero.flare}
          alt=""
          fill
          sizes="100vw"
          className=" object-cover"
        />
      </div>

      {/* tree */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[950px] opacity-30 sm:h-[1200px] lg:h-[1500px]">
        <Image
          src={assets.contact.tree}
          alt=""
          fill
          sizes="100vw"
          className=" object-cover"
        />
      </div>

      {/* Hualian character illustration */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[600px] w-[min(90vw,650px)] -translate-x-1/2 overflow-hidden sm:h-[1000px] sm:w-[900px] lg:left-0 lg:translate-x-0 xl:h-[900px] xl:w-[800px]">
        <Image
          src={assets.contact.illustration}
          alt="hualian character illustration"
          width={993}
          height={900}
          className="absolute left-0 top-0 object-cover"
        />
      </div>

      {/* Contact cards — right side */}
      <div className="relative z-10 mx-auto flex w-[calc(100%-2rem)] max-w-[500px] flex-col items-center gap-8 pt-4 lg:absolute lg:right-[25%] lg:top-[10%] xl:right-[15%] xl:top-[36%]">
        {/* "Follow for more of my works" heading */}
        <div className="relative mb-2 w-full text-center">
          <Image
            src={assets.hero.star}
            alt="star"
            width={24}
            height={24}
            className="absolute right-5 top-10"
          />
          <Image
            src={assets.hero.star}
            alt="star"
            width={38}
            height={38}
            className="absolute left-10 -top-5"
          />
          <p
            style={{
              color: "#fff9c3",
              lineHeight: 1.4,
            }}
            className="font-handwriting text-[32px] sm:text-[38px] lg:text-[42px]"
          >
            Follow for
            <br />
            more of my works
          </p>
        </div>

        {/* X / Twitter */}
        <a
          href="https://x.com/iptsuu_u"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 transition-opacity hover:opacity-80 sm:gap-6 sm:px-6"
          style={{ background: "rgba(255,249,195,0.2)" }}
        >
          <span className="relative h-6 w-6 shrink-0">
            <Image
              src={assets.social.x}
              alt="X/Twitter"
              fill
              sizes="24px"
              className="object-contain"
            />
          </span>
          <span
            style={{
              fontWeight: 600,
              color: "#fff",
            }}
            className="text-lg font-semibold sm:text-2xl"
          >
            @iptsuu_u
          </span>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/iptsuu_u/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 transition-opacity hover:opacity-80 sm:gap-6 sm:px-6"
          style={{ background: "rgba(255,249,195,0.2)" }}
        >
          <span className="relative h-6 w-6 shrink-0">
            <Image
              src={assets.social.instagram}
              alt="Instagram"
              fill
              sizes="24px"
              className="object-contain"
            />
          </span>
          <span
            style={{
              fontWeight: 600,
              color: "#fff",
            }}
            className="text-lg font-semibold sm:text-2xl"
          >
            iptsuu_u
          </span>
        </a>

        {/* Official Contact label */}
        <p
          style={{
            color: "#fff",
          }}
          className="font-handwriting text-2xl sm:text-3xl"
        >
          Official Contact
        </p>

        {/* Email */}
        <a
          href="mailto:iptsu.official@gmail.com"
          className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 transition-opacity hover:opacity-80 sm:gap-6 sm:px-6"
          style={{ background: "rgba(255,249,195,0.2)" }}
        >
          <span className="relative h-6 w-6 shrink-0">
            <Image
              src={assets.social.email}
              alt="email"
              fill
              sizes="24px"
              className="object-contain"
            />
          </span>
          <span
            style={{
              fontWeight: 600,
              color: "#fff",
            }}
            className="break-all text-base font-semibold sm:text-2xl"
          >
            iptsu.official@gmail.com
          </span>
        </a>
      </div>

      {/* footer copyright */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center px-2 py-5">
        <p
          style={{
            fontWeight: 700,
            fontSize: 16,
            color: "#f2c28f",
          }}
        >
          © 2026 iptsu · All rights reserved.
        </p>
      </div>
    </section>
  );
}
