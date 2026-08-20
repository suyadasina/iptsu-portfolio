"use client";

import Image from "next/image";

const imgStarAboutMe = "/assets/hero-assets-Star.svg";
const imgHualianBgTree = "/assets/aboutme-tree-right.svg";
const imgAvatar = "/assets/aboutme-profile.svg";

const posts = [
  {
    date: "post 12/27/00",
    caption: "post caption blablablablabla",
  },
  {
    date: "post 12/27/00",
    caption: "post caption blablablablabla",
  },
  {
    date: "post 12/27/00",
    caption: "post caption blablablablabla",
  },
];

const stars = [
  {
    width: 59,
    height: 59,
    className: "right-[360px] top-[540px]",
  },
  {
    width: 59,
    height: 59,
    className: "left-[128px] top-[420px]",
  },
  {
    width: 35,
    height: 35,
    className: "right-[190px] top-[420px]",
  },
  {
    width: 35,
    height: 35,
    className: "left-[344px] top-[560px]",
  },
  {
    width: 59,
    height: 59,
    className: "right-[360px] bottom-[40px]",
  },
  {
    width: 59,
    height: 59,
    className: "left-[128px] bottom-[160px]",
  },
  {
    width: 35,
    height: 35,
    className: "right-[190px] bottom-[180px]",
  },
  {
    width: 35,
    height: 35,
    className: "left-[344px] bottom-[80px]",
  },
];

function Avatar() {
  return (
    <div className="relative h-[280px] w-[280px]">
      {/* Ring */}
      <div className="absolute inset-[10%] rounded-full border-2 border-[#e8e8e8]/50" />

      {/* Avatar */}
      <div className="absolute inset-[15%] overflow-hidden rounded-full">
        <Image
          src={imgAvatar}
          alt="iptsu avatar"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}

function PostCard({ date, caption }: { date: string; caption: string }) {
  return (
    <article className="flex w-full max-w-[400px] flex-shrink-0 flex-col gap-4 rounded-2xl border border-[#d6765c]/20 bg-[#eeeeee]/10 p-6">
      <div className="flex items-center gap-4">
        <div className="h-[52px] w-[52px] flex-shrink-0 overflow-hidden rounded-full" />

        <span className="font-inria text-2xl text-[#d1cfcf]">iptsuu_u</span>
      </div>

      <div className="h-[200px] rounded-lg bg-[#dcd8d8]" />

      <p className="font-inria text-2xl text-[#d1cfcf]">{date}</p>

      <p className="font-inria text-2xl text-[#d1cfcf]">{caption}</p>
    </article>
  );
}

export default function AboutMe() {
  return (
    <section id="about" className="relative w-full h-[1500px] py-[100px]">
      {/* Background ellipse */}
      <div className="absolute left-1/2 top-[85%] h-[200%] w-[200%] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-[#36363d] z-0" />

      <div className="absolute left-1/2 top-[85%] h-[202%] w-[202%] -translate-x-1/2 -translate-y-1/2 rounded-[100%] border-[4px] border-[#36363d]/20 z-0" />

      {/* Right tree */}
      <div className="absolute pointer-events-none h-[200%] w-full left-[20%] top-[-30%] overflow-hidden opacity-60 mix-blend-color-burn z-0">
        <Image src={imgHualianBgTree} alt="" fill />
      </div>

      {/* Left tree */}
      <div className="absolute pointer-events-none h-[200%] w-full right-[20%] top-[-30%] overflow-hidden opacity-60 mix-blend-color-burn z-0">
        <Image src={imgHualianBgTree} alt="" fill className=" -scale-x-100" />
      </div>

      {/* Introduction section */}
      <div className="relative flex flex-col gap-6 items-center z-10 bottom-40">
        {/* Introduction */}
        <div className=" text-center ">
          <h2 className="font-inria text-5xl font-bold leading-[1.2] text-[#fed791]">
            Hi! i&apos;m iptsu
          </h2>
        </div>

        {/* Avatar */}
        <Avatar />

        {/* Tagline */}
        <div className=" text-center">
          <p className="font-inria text-3xl font-bold leading-[1.5] text-[#e8e8e8]">
            It&apos;s nice to meet you!
            <br />
            I&apos;m an artist from Thailand.
          </p>
        </div>
      </div>

      <div className="relative flex flex-col gap-6 items-center z-10 ">
        {/* Recent Post */}
        <div id="recentpost" className="mt-20 mb-12 text-center">
          <h2 className="font-inria text-5xl font-bold text-[#fed791]">
            Recent Post
          </h2>
        </div>

        {/* Posts */}
        <div className=" flex flex-row items-start justify-center gap-4 px-8">
          {posts.map((post, index) => (
            <PostCard key={index} date={post.date} caption={post.caption} />
          ))}
        </div>

        {/* Follow */}
        <div className="mt-12 px-6 text-center">
          <p className="font-inria text-3xl font-bold text-[#e8e8e8]">
            Or, you can{" "}
            <a href="#contact" className="text-[#ffd894] underline">
              follow me
            </a>{" "}
            to catch up with any updates
          </p>
        </div>
      </div>

      {/* Decorative stars */}
      {stars.map((star, index) => (
        <Image
          key={index}
          src={imgStarAboutMe}
          alt=""
          width={star.width}
          height={star.height}
          className={`pointer-events-none absolute ${star.className}`}
        />
      ))}
    </section>
  );
}
