const services = [
  {
    name: "Technology consulting",
    summary: "Decide where to invest and what can wait.",
    detail:
      "Should you upgrade your current system, buy a replacement, or build something custom? We compare the costs, risks, and day-to-day impact of each option, then help you put the right one into practice.",
  },
  {
    name: "Managed IT services",
    summary: "One place to turn for everyday IT support.",
    detail:
      "Employees can come to us for help with everything from a new laptop to a locked account. Behind the scenes, we keep devices up to date and work with your vendors to resolve recurring issues.",
  },
  {
    name: "Software development",
    summary: "Custom applications for your customers and your team.",
    detail:
      "We build customer portals, internal tools, and web applications. For a new product, an early prototype lets you test the idea with real users. For existing software, we can add features or connect it to other systems.",
  },
  {
    name: "Cloud & infrastructure",
    summary: "Keep systems reliable and hosting costs under control.",
    detail:
      "Where you host an application affects how well it performs, what it costs, and how easily it can grow. We design and manage cloud environments, migrate existing systems, and tune servers and networks as demand changes.",
  },
  {
    name: "AI & automation",
    summary: "Automate routine tasks and find answers faster.",
    detail:
      "A single customer email can trigger a ticket and route it to the right person. An AI assistant can then search your internal guides and draft a reply for someone on your team to review.",
  },
];

export function Services() {
  return (
    <section id="services" className="band bg-white">
      <div className="wrap">
        <div className="label">Services</div>
        <div className="mt-7 grid gap-y-8 lg:grid-cols-[35%_65%]">
          <h2 className="lg:max-w-[7em]">
            How we can help<span>.</span>
          </h2>
          <div className="border-line border-b">
            {services.map(({ name, summary, detail }) => (
              <details key={name} className="group border-line border-t">
                <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-y-2 py-5 md:grid-cols-[50%_45%_5%] md:py-7">
                  <strong className="pr-2 text-xl leading-tight font-extrabold tracking-[-.045em] md:text-[clamp(1.25rem,1.8vw,1.8rem)]">
                    {name}
                  </strong>
                  <span className="text-muted col-start-1 row-start-2 text-[15px] md:col-start-2 md:row-start-1">
                    {summary}
                  </span>
                  <span
                    aria-hidden="true"
                    className="group-open:text-orchid col-start-2 row-start-1 justify-self-end text-2xl group-open:rotate-45 md:col-start-3"
                  >
                    +
                  </span>
                </summary>
                <p className="mr-[5%] mb-7 text-base">{detail}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
