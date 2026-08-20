"use client";

import Image from "next/image";

const imgHualian = "/assets/illustration/contact-illustration-main.svg";
const imgStar = "/assets/hero-assets-Star.svg";
const imgX = "/assets/X-logo.svg";
const imgInstagram = "/assets/IG-logo.svg";
const imgMail = "/assets/EMAIL-logo.svg";
const imgHeroFlare = "/assets/hero-illustration-effect-flare.svg";
const imgTree = "/assets/bg-tree.svg";

export default function Contact() {
  return (
    <section id="contact-section" className="relative w-full h-[900px] py-20">
      {/* flare bg */}
      <div
        className="absolute pointer-events-none left-0 -bottom-10 "
        style={{ width: "100%", height: "100%" }}
      >
        <Image src={imgHeroFlare} alt="" fill className=" object-cover" />
      </div>

      {/* tree */}
      <div
        className="absolute pointer-events-none left-0 -bottom-10  opacity-30"
        style={{ width: "100%", height: 1500 }}
      >
        <Image src={imgTree} alt="" fill className=" object-cover" />
      </div>

      {/* Hualian character illustration */}
      <div
        className="absolute pointer-events-none overflow-hidden left-0 -bottom-10"
        style={{ width: 800, height: 1000 }}
      >
        <Image
          src={imgHualian}
          alt="hualian character illustration"
          width={993}
          height={900}
          className="absolute left-0 top-0 object-cover"
        />
      </div>

      {/* Contact cards — right side */}
      <div
        className="absolute flex flex-col gap-9 items-center"
        style={{ right: "15%", top: "32%", width: 500 }}
      >
        {/* "Follow for more of my works" heading */}
        <div
          className="relative w-full text-center"
          style={{ marginBottom: 8 }}
        >
          <Image
            src={imgStar}
            alt="star"
            width={24}
            height={24}
            className="absolute right-5 top-10"
          />
          <Image
            src={imgStar}
            alt="star"
            width={38}
            height={38}
            className="absolute left-10 -top-5"
          />
          <p
            className="font-handwriting text-center"
            style={{
              fontSize: 42,
              color: "#fff9c3",
              lineHeight: 1.4,
            }}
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
          className="flex items-center gap-6 px-6 py-3 rounded-2xl w-full transition-opacity hover:opacity-80"
          style={{ background: "rgba(255,249,195,0.2)", width: 400 }}
        >
          <Image src={imgX} alt="X/Twitter" width={24} height={24} />
          <span
            style={{
              fontWeight: 600,
              fontSize: 24,
              color: "#fff",
            }}
          >
            @iptsuu_u
          </span>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/iptsuu_u/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-6 px-6 py-3 rounded-2xl w-full transition-opacity hover:opacity-80"
          style={{ background: "rgba(255,249,195,0.2)", width: 400 }}
        >
          <Image src={imgInstagram} alt="Instagram" width={24} height={24} />
          <span
            style={{
              fontWeight: 600,
              fontSize: 24,
              color: "#fff",
            }}
          >
            iptsuu_u
          </span>
        </a>

        {/* Official Contact label */}
        <p
          className="font-handwriting text-center"
          style={{
            fontSize: 30,
            color: "#fff",
          }}
        >
          Official Contact
        </p>

        {/* Email */}
        <a
          href="mailto:iptsu.official@gmail.com"
          className="flex items-center gap-6 px-6 py-3 rounded-2xl transition-opacity hover:opacity-80"
          style={{ background: "rgba(255,249,195,0.2)", width: 400 }}
        >
          <Image src={imgMail} alt="email" width={24} height={24} />
          <span
            style={{
              fontWeight: 600,
              fontSize: 24,
              color: "#fff",
            }}
          >
            iptsu.official@gmail.com
          </span>
        </a>
      </div>

      {/* footer copyright */}
      <div className="absolute -bottom-5 left-0 right-0 flex items-center justify-center px-2 py-5">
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
