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
    <section id="howtocommission" className="relative h-[2000px] w-full my-10 ">
      {/* Background ellipse */}
      <div className="absolute pointer-events-none h-[120%] w-[120%] top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-[#36363d] z-0">
        <Image src={assets.commission.ellipse} fill alt="ellipse-bg" />
      </div>

      {/* Corner tree decorations */}
      {cornerTrees.map((tree) => (
        <div
          key={tree.className}
          className={`pointer-events-none absolute h-[400px] w-[350px] ${tree.className}`}
        >
          <Image
            src={assets.commission.tree}
            alt=""
            fill
            className="object-cover"
            style={{
              transform: tree.transform,
            }}
          />
        </div>
      ))}

      {/* curved arc text "If you want to commission me..." */}
      <div
        className="relative text-center"
        style={{ marginBottom: 16, height: 60 }}
      >
        <svg
          viewBox="0 0 900 80"
          className="mx-auto"
          style={{ width: 900, overflow: "visible" }}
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
      <div className="relative text-center mt-50  ">
        <p
          className="text-5xl left-[40%] top-[-16%] -translate-x-1/2 absolute"
          style={{
            color: "#2f2f32",
          }}
        >
          This is
        </p>
        <div className="flex flex-col  gap-8">
          <p
            className="font-handwriting ml-40"
            style={{
              fontSize: 68,
              color: "#2f2f32",
              lineHeight: 1.1,
            }}
          >
            How to
          </p>
          <p
            className="font-handwriting"
            style={{
              fontSize: 68,
              color: "#2f2f32",
              lineHeight: 1.1,
            }}
          >
            Make Commission
          </p>
        </div>
      </div>

      {/* Commission price table image */}
      <div className="relative my-20 h-[600px] w-[2200px] rounded-2xl translate-x-[-50%] left-[50%]">
        <Image
          src={assets.commission.rate}
          fill
          alt="Commission price rate table"
        />
      </div>

      {/* Read Work Conditions button */}
      <div
        className="relative flex justify-center"
        style={{ marginBottom: 120 }}
      >
        <button
          type="button"
          className="px-6 py-4 rounded-2xl transition-opacity hover:opacity-80"
          style={{ background: "rgba(254, 254, 254, 0.2)", minWidth: 453 }}
        >
          <span
            className="text-3xl"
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
      <div
        id="myarts"
        className="relative text-center"
        style={{ marginBottom: 10 }}
      >
        <p
          className="font-handwriting"
          style={{
            fontSize: 68,
            color: "#ffd894",
          }}
        >
          Sample
        </p>
      </div>

      {/* Sample artwork collage */}
      <div className="relative mx-auto w-full max-w-[900px]">
        {/* Desktop */}
        <div className="relative hidden h-[620px] md:block">
          <div
            className="absolute left-[-100] top-0 h-[300px] w-[300px] overflow-hidden rounded-3xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image
              src={sampleImages[0]}
              alt="sample artwork"
              fill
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
              className="object-cover"
            />
          </div>
        </div>

        {/* Mobile */}
        <div className="grid grid-cols-2 gap-3 px-4 md:hidden">
          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image src={sampleImages[0]} alt="sample artwork 1" fill className="object-cover" />
          </div>

          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image src={sampleImages[2]} alt="sample artwork 3" fill className="object-cover" />
          </div>

          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image src={sampleImages[5]} alt="sample artwork 6" fill className="object-cover" />
          </div>

          <div
            className="relative aspect-square overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image src={sampleImages[1]} alt="sample artwork 2" fill className="object-cover" />
          </div>

          <div
            className="relative col-span-2 aspect-[1.6] overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image src={sampleImages[4]} alt="sample artwork 5" fill className="object-cover" />
          </div>

          <div
            className="relative col-span-2 aspect-[1.6] overflow-hidden rounded-2xl"
            style={{ backgroundColor: "#dcd8d8" }}
          >
            <Image src={sampleImages[3]} alt="sample artwork 4" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
