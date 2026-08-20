import Image from "next/image";
import { assets } from "@/lib/assets";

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
    <div className="relative h-[220px] w-[220px] sm:h-[260px] sm:w-[260px] lg:h-[280px] lg:w-[280px]">
      {/* Ring */}
      <div className="absolute inset-[10%] rounded-full border-2 border-[#e8e8e8]/50" />

      {/* Avatar */}
      <div className="absolute inset-[15%] overflow-hidden rounded-full">
        <Image
          src={assets.about.avatar}
          alt="iptsu avatar"
          fill
          className="object-cover"
          sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 280px"
        />
      </div>
    </div>
  );
}

function PostCard({ date, caption }: { date: string; caption: string }) {
  return (
    <article className="flex w-full max-w-[400px] flex-shrink-0 flex-col gap-4 rounded-2xl border border-[#d6765c]/20 bg-[#eeeeee]/10 p-4 sm:p-6">
      <div className="flex items-center gap-4">
        <div className="h-[52px] w-[52px] flex-shrink-0 overflow-hidden rounded-full" />

        <span className="font-inria text-2xl text-[#d1cfcf]">iptsuu_u</span>
      </div>

      <div className="h-[160px] rounded-lg bg-[#dcd8d8] sm:h-[200px]" />

      <p className="font-inria text-2xl text-[#d1cfcf]">{date}</p>

      <p className="font-inria text-2xl text-[#d1cfcf]">{caption}</p>
    </article>
  );
}

export default function AboutMe() {
  return (
    <section
      id="about"
      className="relative z-5 w-full overflow-visible py-20  sm:h-[2400px] lg:h-[1800px] xl:h-[1600px]"
    >
      {/* Background ellipse */}
      <div className="absolute left-1/2 top-[85vw] z-0 h-[200vw] w-[200vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[#36363d] sm:top-[80vw]  lg:top-[85vw]" />

      <div className="absolute left-1/2 top-[85vw] z-0 h-[202vw] w-[202vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[4px] border-[#36363d]/20 sm:top-[80vw] lg:top-[85vw]" />

      {/* Right tree */}
      <div className="absolute pointer-events-none h-[200%] w-full left-[20%] top-[-30%] overflow-hidden opacity-60 mix-blend-color-burn z-0">
        <Image src={assets.about.tree} alt="" fill sizes="200vw" />
      </div>

      {/* Left tree */}
      <div className="absolute pointer-events-none h-[200%] w-full right-[20%] top-[-30%] overflow-hidden opacity-60 mix-blend-color-burn z-0">
        <Image
          src={assets.about.tree}
          alt=""
          fill
          sizes="200vw"
          className=" -scale-x-100"
        />
      </div>

      {/* Introduction section */}
      <div className="relative  z-10 flex flex-col items-center gap-4  sm:gap-6 ">
        {/* Introduction */}
        <div className=" text-center ">
          <h2 className="font-inria text-4xl font-bold leading-[1.2] text-[#fed791] sm:text-5xl">
            Hi! i&apos;m iptsu
          </h2>
        </div>

        {/* Avatar */}
        <Avatar />

        {/* Tagline */}
        <div className=" text-center">
          <p className="font-inria px-4 text-xl font-bold leading-[1.5] text-[#e8e8e8] sm:text-3xl">
            It&apos;s nice to meet you!
            <br />
            I&apos;m an artist from Thailand.
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Recent Post */}
        <div id="recentpost" className="mt-20 mb-12 text-center">
          <h2 className="font-inria text-4xl font-bold text-[#fed791] sm:text-5xl">
            Recent Post
          </h2>
        </div>

        {/* Posts */}
        <div className="flex w-full flex-col items-center justify-center gap-4 px-4 lg:flex-row lg:items-start lg:px-8">
          {posts.map((post, index) => (
            <PostCard key={index} date={post.date} caption={post.caption} />
          ))}
        </div>

        {/* Follow */}
        <div className="mt-12 px-6 text-center">
          <p className="font-inria px-4 text-xl font-bold text-[#e8e8e8] sm:text-3xl">
            Or, you can{" "}
            <a href="#contact-section" className="text-[#ffd894] underline">
              follow me
            </a>{" "}
            to catch up with any updates
          </p>
        </div>
      </div>

      {/* Decorative stars */}
      {/* {stars.map((star, index) => (
        <Image
          key={index}
          src={assets.hero.star}
          alt=""
          width={star.width}
          height={star.height}
          className={`pointer-events-none absolute hidden sm:block ${star.className}`}
        />
      ))} */}
    </section>
  );
}
