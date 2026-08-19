"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";

export default function Hero() {
  return (
    <section className="w-full bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <p className="mb-4 inline-block rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-600">
              Commission platform
            </p>

            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
              Commission Port — Beautiful commissions, delivered faster
            </h1>

            <p className="mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-300">
              A modern, trustworthy place to manage and request art commissions — built
              for creators and clients. Browse portfolios, request custom work, and
              collaborate without friction.
            </p>

            <div className="mt-8 flex w-full max-w-sm gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow hover:opacity-95"
              >
                Get started
              </a>

              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium text-primary hover:bg-zinc-50"
              >
                Learn more
              </a>
            </div>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative mx-auto w-full max-w-2xl">
              <Image
                src="/assets/hero-illustration-background.svg"
                alt="Hero background"
                width={1200}
                height={800}
                className="w-full h-auto"
                priority
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <Image
                  src="/assets/hero-illustration-main.svg"
                  alt="Hero main"
                  width={900}
                  height={600}
                  className="w-full h-auto max-w-[720px]"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
