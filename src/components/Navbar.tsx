import { Arrow } from "@/components/Arrow";
import { Brand } from "@/components/Brand";

export function Navbar() {
  return (
    <header id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-4">
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="wrap border-line flex flex-wrap items-center gap-x-[4%] gap-y-3 border-b py-5 text-sm font-extrabold md:h-[106px] md:py-0 md:text-[15px]"
      >
        <Brand />
        <div className="order-last flex w-full justify-between gap-[3.2vw] md:order-none md:w-auto">
          <a href="#services">
            Services <span aria-hidden="true">↓</span>
          </a>
          <a href="#approach">Our approach</a>
        </div>
        <a className="button" href="#contact">
          Get in touch <Arrow />
        </a>
      </nav>
    </header>
  );
}
