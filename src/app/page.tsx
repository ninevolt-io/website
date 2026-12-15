import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";

const steps = [
  [
    "Understand",
    "What’s working well today? Where does your team get stuck? Those answers shape the project.",
  ],
  [
    "Plan",
    "We compare options with you and agree on priorities, costs, and timing before work begins.",
  ],
  ["Build", "Your team tries out changes as we go, while there’s still time to adjust the design."],
  [
    "Support",
    "After launch, we help people get comfortable with the new tools and can take care of maintenance and updates.",
  ],
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <section id="approach" className="band">
          <div className="wrap">
            <div className="label">Our approach</div>
            <h2 className="mt-5">
              How we work together<span>.</span>
            </h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([title, copy]) => (
                <li key={title} className="border-line border-t pt-5">
                  <h3 className="mb-3 text-[1.75rem] tracking-[-.045em]">{title}</h3>
                  <p className="text-base">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <Contact direct={Boolean(process.env.RESEND_API_KEY?.trim())} />
      </main>
      <Footer />
    </>
  );
}
