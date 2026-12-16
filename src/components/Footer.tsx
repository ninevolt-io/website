import { contactEmail } from "@/lib/contact";
import { Brand } from "@/components/Brand";

export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-5 py-10 text-sm">
        <Brand />
        <a className="font-extrabold" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
        <small className="text-muted order-last w-full text-xs md:order-none md:w-auto">
          © {new Date().getFullYear()} Nine Volt Solutions LLC
        </small>
        <a href="#top" className="font-extrabold">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
