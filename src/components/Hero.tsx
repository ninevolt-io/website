import Image from "next/image";
import stack from "@/assets/hero-stack.svg";
import { Arrow } from "@/components/Arrow";

export function Hero() {
  return (
    <section className="wrap grid items-center gap-y-8 py-12 md:grid-cols-[58%_42%] md:pt-[clamp(64px,6vw,100px)] md:pb-[clamp(72px,7vw,110px)]">
      <div>
        <h1 className="text-[min(10.6vw,4.5rem)] md:text-[min(6.25vw,6.125rem)]">
          One technology
          <br /> partner for your
          <br /> business<span>.</span>
        </h1>
        <p className="mt-6 max-w-[46ch] md:pr-4">
          Nine Volt helps you plan technology investments, manage everyday IT, and build software
          around the way your business works.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-extrabold md:gap-x-8 md:text-[15px]">
          <a className="button md:px-7 md:py-4" href="#contact">
            Let’s talk <Arrow />
          </a>
          <a href="#services">
            Explore services <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <Image
        src={stack}
        alt=""
        width={500}
        height={440}
        loading="eager"
        className="mx-auto h-auto w-[85%] max-w-md md:w-full md:max-w-none"
      />
    </section>
  );
}
