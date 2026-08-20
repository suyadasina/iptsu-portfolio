import Image from "next/image";
import { assets, sampleImages } from "@/lib/assets";

const cornerTrees = [
  {
    className: "right-0 top-30",
    transform: "scaleY(-1) rotate(180deg)",
  },
  {
    className: "left-0 top-30",
    transform: undefined,
  },
  {
    className: "right-0 -bottom-60",
    transform: "rotate(180deg)",
  },
  {
    className: "left-0 -bottom-60",
    transform: "scaleY(-1)",
  },
];

export default function Commission() {
  return (
    <section
      id="howtocommission"
      className="relative z-10 min-h-[2050px] w-full overflow-visible py-10 sm:min-h-[2200px] lg:h-[2000px] lg:py-0"
    >
      {/* Background ellipse */}
      <div className="pointer-events-none absolute left-1/2 top-[10%] z-0 h-[200vw] w-[200vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] sm:top-[56%] lg:top-[52%] xl:top-[70%]">
        <Image src={assets.commission.ellipse} fill alt="ellipse-bg" />
      </div>

      {/* Corner tree decorations */}
      {cornerTrees.map((tree) => (
        <div
          key={tree.className}
          className={`pointer-events-none absolute h-[220px] w-[190px] sm:h-[300px] sm:w-[260px] lg:h-[400px] lg:w-[350px] ${tree.className}`}
        >
          <Image
            src={assets.commission.tree}
            alt=""
            fill
            sizes="(max-width: 640px) 190px, (max-width: 1024px) 260px, 350px"
            className="object-cover"
            style={{
              transform: tree.transform,
            }}
          />
        </div>
      ))}

      {/* curved arc text "If you want to commission me..." */}
      <div className="relative mb-4 h-12 text-center sm:h-[60px]">
        <svg
          viewBox="0 0 900 80"
          className="mx-auto w-full max-w-[900px] overflow-visible"
        >
          <path id="arc" d="M 50 60 Q 450 -20 850 60" fill="none" />
          <text
            className="text-5xl"
            style={{
              fontWeight: 700,
              fill: "#fed791",
            }}
          >
            <textPath href="#arc" startOffset="50%" textAnchor="middle">
              If you want to commission me...
            </textPath>
          </text>
        </svg>
      </div>

      {/* "This is" + "How to Make Commission" */}
      <div className="relative mt-24 text-center sm:mt-40 lg:mt-50">
        <p
          className="absolute left-1/2 top-[-24%] -translate-x-1/2 text-3xl sm:top-[-16%] sm:text-5xl lg:left-[40%]"
          style={{
            color: "#2f2f32",
          }}
        >
          This is
        </p>
        <div className="flex flex-col gap-4 sm:gap-8">
          <p
            className="font-handwriting ml-10 text-[46px] sm:ml-40 sm:text-[68px]"
            style={{
              color: "#2f2f32",
              lineHeight: 1.1,
            }}
          >
            How to
          </p>
          <p
            className="font-handwriting text-[46px] sm:text-[68px]"
            style={{
              color: "#2f2f32",
              lineHeight: 1.1,
            }}
          >
            Make Commission
          </p>
        </div>
      </div>

      {/* Commission price table image */}
      <div className="relative left-1/2 my-12 h-[230px] w-[calc(100%-2rem)] -translate-x-1/2 rounded-2xl sm:my-20 sm:h-[400px] sm:w-[calc(100%-4rem)] lg:h-[600px] lg:w-[2200px]">
        <Image
          src={assets.commission.rate}
          fill
          sizes="100vw"
          alt="Commission price rate table"
        />
      </div>

      {/* Read Work Conditions button */}
      <div className="relative mb-16 flex justify-center">
        <button
          type="button"
          className="w-[calc(100%-2rem)] max-w-[453px] rounded-2xl px-4 py-3 transition-opacity hover:opacity-80 sm:px-6 sm:py-4"
          style={{ background: "rgba(254, 254, 254, 0.2)" }}
        >
          <span
            className="text-xl sm:text-3xl"
            style={{
              fontWeight: 700,
              color: "#fff",
            }}
          >
            Read Work Conditions
          </span>
        </button>
      </div>

      {/* Sample heading */}
      <div id="myarts" className="relative mb-2 text-center">
        <p
          style={{
            color: "#ffd894",
          }}
          className="font-handwriting text-[52px] sm:text-[68px]"
        >
          Sample
        </p>
      </div>

      {/* Sample artwork collage */}
      <div className="relative mx-auto w-full max-w-[900px]">
        {/* Desktop */}
        <div className="relative hidden h-[620px] lg:block">
          <div
            className="absolute left-[-100] top-0 h-[300px] w-[300px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[0]}
              alt="sample artwork"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="absolute left-[220px] top-[70px] h-[230px] w-[230px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[1]}
              alt="sample artwork"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="absolute left-[470px] top-[130px] h-[200px] w-[200px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[2]}
              alt="sample artwork"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="absolute left-[690px] top-[15px] h-[360px] w-[260px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[3]}
              alt="sample artwork"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="absolute left-[20px] top-[320px] h-[180px] w-[430px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[4]}
              alt="sample artwork"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="absolute left-[470px] top-[400px] h-[180px] w-[390px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[5]}
              alt="sample artwork"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Mobile */}
        <div className="grid grid-cols-2 gap-3 px-4 lg:hidden">
          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[0]}
              alt="sample artwork 1"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[2]}
              alt="sample artwork 3"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[5]}
              alt="sample artwork 6"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[1]}
              alt="sample artwork 2"
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover"
            />
          </div>

          <div
            className="relative col-span-2 aspect-[1.6] overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[4]}
              alt="sample artwork 5"
              fill
              sizes="(max-width: 1024px) calc(100vw - 2rem), 900px"
              className="object-cover"
            />
          </div>

          <div
            className="relative col-span-2 aspect-[1.6] overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[3]}
              alt="sample artwork 4"
              fill
              sizes="(max-width: 1024px) calc(100vw - 2rem), 900px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
