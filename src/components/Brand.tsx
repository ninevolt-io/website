import Image from "next/image";
import logo from "../../docs/identity/kit/nine-volt-light-bg.svg";

export function Brand() {
  return (
    <a href="#top" aria-label="Nine Volt home" className="mr-auto">
      <Image
        src={logo}
        width={440}
        height={108}
        alt="Nine Volt"
        className="h-auto w-[clamp(8rem,14vw,13.5rem)]"
      />
    </a>
  );
}
