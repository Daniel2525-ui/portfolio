import Image from "next/image";
import { MobileSectionNav, SectionNav } from "./section-nav";
import { ChaosToCalm } from "./chaos-to-calm";
import { SweetNibletsLogo, UDaysLogo } from "./project-logos";
import { ContactDemo } from "./contact-demo";
import { ProblemPicker } from "./problem-picker";
import { ProcessSteps } from "./process-steps";

const CONTACT_EMAIL = "erledanielsudario@gmail.com";
const GITHUB_URL = "https://github.com/Daniel2525-ui";

// Optional details: each one appears on the site only once it is filled in.
const SCHOOL: string = ""; // e.g. "Father Saturnino Urios University"
const EXPECTED_GRADUATION: string = ""; // e.g. "2027"
const PHONE: string = ""; // e.g. "0912 345 6789"
const MESSENGER_URL: string = ""; // e.g. "https://m.me/yourpage"

// Client quotes. The one below is a SAMPLE so you can see the layout: it shows a visible
// "Sample review" tag. Replace it with the owner's real words (and set sample: false) before you deploy.
// Empty the list to hide the section.
const TESTIMONIALS: { quote: string; name: string; role: string; sample: boolean }[] = [
  {
    quote:
      "Guests can now see which dates are open and send their payment without messaging us first. Our staff handle everything from one inbox, and we stopped losing track of requests.",
    name: "[Owner’s name]",
    role: "Owner, Domicilio de Villanueva",
    sample: true,
  },
];

// `result` is optional: add a real number from the owner (e.g. "Messages about open slots dropped by half")
// and it shows as a highlighted line. Leave it "" until you have one.
const PROJECTS = [
  {
    name: "Domicilio de Villanueva",
    kind: "Heritage guesthouse & event venue · Cabadbaran City",
    url: "https://www.domiciliodevillanueva.com",
    image: "/work/domicilio.png",
    alt: "Domicilio de Villanueva home page",
    before:
      "Guests had to message to ask which dates were free, then send payment screenshots in chat. Staff kept track of requests, payments and walk-ins across conversations.",
    now: "Guests check the calendar and send payment proof online, and their dates are held while staff confirm. Staff handle every request, payment and monthly report from one inbox.",
    result: "",
    features: ["Availability calendar", "Payment upload", "Staff inbox", "Monthly reports"],
  },
];

// `icon` is an SVG path drawn on a 24×24 grid. `example` fills the small sample screen shown with each fix.
const PROBLEMS: { problem: string; fix: string; icon: string; screen: string; example: [string, string][] }[] = [
  {
    problem: "Customers message you just to ask what’s available.",
    fix: "A page that’s always up to date, where they check and pay on their own.",
    screen: "Bookings",
    icon: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
    example: [
      ["Sat, Dec 12", "Open"],
      ["Sun, Dec 13", "Reserved"],
      ["Mon, Dec 14", "Open"],
    ],
  },
  {
    problem: "Payments live in chat threads, notebooks or spreadsheets.",
    fix: "Every payment recorded automatically and matched to the right customer.",
    screen: "Payments",
    icon: "M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H3zM3 7V6a2 2 0 0 1 2-2h11M16 13.5h.01",
    example: [
      ["Santos family · ₱4,500", "Paid"],
      ["R. Cruz · ₱2,000", "Checking"],
      ["Event deposit · ₱10,000", "Paid"],
    ],
  },
  {
    problem: "You can’t easily see how the business is doing.",
    fix: "One dashboard with sales, schedules and customers, on your phone or computer.",
    screen: "Dashboard",
    icon: "M4 20V11M10 20V5M16 20v-6M21 20H3",
    example: [
      ["Sales this week", "Up"],
      ["Reservations today", "6"],
      ["Repeat customers", "12"],
    ],
  },
  {
    problem: "Stock runs out before anyone notices.",
    fix: "Inventory that updates with every sale and warns you when it’s low.",
    screen: "Inventory",
    icon: "M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10",
    example: [
      ["Sweet corn cups", "8 left"],
      ["Butter", "Low"],
      ["Cheese powder", "OK"],
    ],
  },
  {
    problem: "Your team repeats the same steps by hand every day.",
    fix: "Routine work handled by the system, so people can focus on customers.",
    screen: "Automations",
    icon: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
    example: [
      ["Daily report", "Automatic"],
      ["Receipts", "Automatic"],
      ["Reminders", "Automatic"],
    ],
  },
  {
    problem: "Your business is hard to find or looks outdated online.",
    fix: "A fast, professional website that works on any phone.",
    screen: "Your website",
    icon: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
    example: [
      ["Works on phones", "Yes"],
      ["Shows on Google", "Yes"],
      ["Your own web address", "Yes"],
    ],
  },
];

const INQUIRY_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Inquiry from your website")}&body=${encodeURIComponent(
  "Business name:\nWhat you do:\nThe task that takes up most of your time:\n",
)}`;

const MORE_WORK = [
  {
    name: "Sweet Niblets POS",
    Logo: SweetNibletsLogo,
    what: "Point of sale and inventory for a food business. Stock is deducted automatically with every sale, and daily reports are ready at closing.",
  },
  {
    name: "CITEC UDays attendance",
    Logo: UDaysLogo,
    url: "https://citec-u-days-attendance-system.vercel.app",
    what: "QR check-in for university event days. Officers scan students in, and organizers watch attendance update live.",
  },
];

function DomicilioLogo() {
  return (
    <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-[#3b2a17]">
      <Image src="/work/domicilio-logo.jpg" alt="" fill sizes="96px" className="object-cover" />
    </span>
  );
}

// Shown in the "My software already runs at" row under the hero.
const CLIENTS = [
  { name: "Domicilio de Villanueva", Logo: DomicilioLogo },
  { name: "Sweet Niblets", Logo: SweetNibletsLogo },
  { name: "CITEC UDays", Logo: UDaysLogo },
];

const STEPS = [
  { title: "Talk", text: "We go through how your business runs and what slows you down." },
  { title: "Build", text: "You see a working version early and shape it with me." },
  { title: "Launch", text: "It goes live, your team is shown how to use it, and I stay on for support." },
];

const STUDYING = [SCHOOL && `at ${SCHOOL}`, EXPECTED_GRADUATION && `(class of ${EXPECTED_GRADUATION})`]
  .filter(Boolean)
  .join(" ");

const FAQS = [
  {
    q: "Who will I be working with?",
    a: `Me, Erle Daniel Sudario. I'm an Information Technology student${STUDYING ? ` ${STUDYING}` : ""}, and I build every project myself, so you always talk to the person doing the work.`,
  },
  {
    q: "Do I need to know anything technical?",
    a: "No. You tell me how your business works, and I handle the technical side and explain things in plain language.",
  },
  {
    q: "How much does it cost?",
    a: "Every business is different, so I give you a price after a short conversation about what you need.",
  },
  {
    q: "Do I own the website or system?",
    a: "It is built for your business and runs under your name. We agree on hosting and handover before work starts.",
  },
  {
    q: "What happens after launch?",
    a: "Your team is shown how to use it, and I stay on for fixes and changes as your business grows.",
  },
];

const sectionHeading = "font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[36px]";
const panel = "rounded-2xl border border-edge bg-card";
const HEADLINE = ["Software", "that", "gives", "you", "your", "time", "back."];

// The "Built on the Rock" motif: wavy rock layers, the lowest one in the accent color.
// The lines are drawn wider than their box so they can glide in once (the `glide` class in globals.css).
function Strata({ className, layers, base = "#c2410c" }: { className?: string; layers: string[]; base?: string }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className ?? ""}`}>
      <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="glide h-full w-[133%] max-w-none">
        <g fill="none" strokeWidth="2" strokeLinecap="round">
          {[
            "M0 20 C 50 8, 110 30, 200 18 S 330 6, 400 22",
            "M0 40 C 60 28, 130 50, 210 38 S 340 26, 400 42",
            "M0 58 C 50 46, 140 68, 220 56 S 350 44, 400 60",
          ].map((d, i) => (
            <path key={d} d={d} stroke={layers[i % layers.length]} vectorEffect="non-scaling-stroke" />
          ))}
          <path
            d="M0 76 C 70 64, 150 86, 230 74 S 350 62, 400 78"
            stroke={base}
            strokeOpacity="0.6"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row">
      <header className="relative flex flex-col gap-6 bg-rock px-6 pb-7 pt-3 text-rock-text sm:pb-9 sm:pt-4 lg:gap-8 sm:px-8 lg:sticky lg:top-0 lg:h-screen lg:w-[380px] lg:shrink-0 lg:justify-between lg:px-10 lg:py-16 xl:w-[420px] xl:px-12">
        <div className="flex flex-col gap-5 lg:gap-8">
          {/* Phones and tablets: brand on the left, GitHub on the right, above a thin rule. */}
          <div className="flex items-center justify-between border-b border-rock-raised pb-3 lg:hidden">
            <p className="text-sm font-bold text-rock-accent">
              BuildWise <span className="font-semibold text-rock-muted">· Built on the Rock</span>
            </p>
            <a
              href={GITHUB_URL}
              className="-mr-2 inline-flex min-h-11 items-center px-2 text-sm font-semibold text-white hover:text-rock-accent"
            >
              GitHub ↗
            </a>
          </div>
          <div className="flex flex-col gap-5 lg:gap-3.5">
            {/* Photo beside the name on phones and tablets, stacked above it in the sidebar. */}
            <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3.5">
              <Image
                src="/daniel.png"
                alt="Photo of Erle Daniel Sudario"
                width={176}
                height={176}
                priority
                className="size-[68px] shrink-0 rounded-full border-[3px] border-rock-raised bg-rock-raised object-cover sm:size-[76px] lg:size-[88px]"
              />
              <div className="flex flex-col gap-1.5 lg:gap-3.5">
                <p className="hidden text-[15px] font-bold text-rock-accent lg:block">
                  BuildWise <span className="font-semibold text-rock-muted">· Built on the Rock</span>
                </p>
                <h1 className="font-display text-[28px] font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px] lg:leading-none">
                  Erle Daniel Sudario
                </h1>
                <p className="font-medium sm:text-lg">Software for small businesses</p>
              </div>
            </div>
            {/* One wrapped row on phones; a stacked list in the sidebar. */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:flex-col lg:items-start lg:gap-3.5">
              <p className="flex items-center gap-2 text-sm text-rock-muted lg:text-[15px]">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-4 text-rock-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                Cabadbaran City, Philippines
              </p>
              <p className="hidden max-w-xs leading-relaxed text-rock-muted lg:block">
                I turn ideas and messy workflows into web software that people actually use.
              </p>
              <p className="flex items-center gap-2 text-sm font-semibold">
                <span aria-hidden="true" className="size-2 rounded-full bg-live" />
                Available for new projects
              </p>
            </div>
          </div>
          <SectionNav />
        </div>
        <a
          href={GITHUB_URL}
          className="hidden self-start py-2.5 text-[15px] font-semibold text-white hover:text-rock-accent lg:block"
        >
          GitHub ↗
        </a>
        {/* Sits in the sidebar's bottom padding, so it never pushes the links off short screens. */}
        <Strata className="absolute inset-x-0 bottom-2 hidden h-12 lg:block" layers={["#2e2820", "#3a3228"]} />
      </header>

      <MobileSectionNav />

      <main className="mx-auto flex w-full min-w-0 overflow-x-clip max-w-[1000px] flex-1 flex-col gap-24 px-6 pb-12 pt-10 sm:px-8 sm:py-16 lg:px-14 lg:py-24">
        <section id="about" aria-label="About" className="flex scroll-mt-24 flex-col gap-10">
          <div className="grid items-center gap-12 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="flex flex-col gap-6">
              <h2 className="font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[56px] xl:text-[60px]">
                {HEADLINE.map((word, i) => (
                  <span key={word}>
                    <span
                      className={`word ${i >= 4 ? "text-accent" : ""}`}
                      style={{ animationDelay: `${0.05 + i * 0.1}s` }}
                    >
                      {word}
                    </span>{" "}
                  </span>
                ))}
              </h2>
              <p className="intro text-lg leading-[1.7] text-body">
                BuildWise is my studio in Cabadbaran City, Philippines. I replace manual, message-by-message work with a
                website your customers enjoy and simple tools your team runs the day from. You deal with one person,
                from the first talk to launch and after.
              </p>
              <div className="intro flex flex-wrap items-center gap-3">
                <a
                  href={INQUIRY_HREF}
                  className="rounded-xl bg-accent px-5 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-accent-deep"
                >
                  Tell me what slows you down
                </a>
                <a href="#work" className="px-1.5 py-3.5 font-bold hover:text-accent-ink">
                  See my work ↓
                </a>
              </div>
            </div>

            <ChaosToCalm />
          </div>

          <div className="reveal flex flex-col gap-5 border-t border-edge pt-8">
            <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-subtle">My software already runs at</p>
            <ul className="grid gap-6 sm:grid-cols-3">
              {CLIENTS.map(({ name, Logo }) => (
                <li key={name} className="flex items-center gap-3 text-[17px] font-bold leading-tight">
                  <Logo />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="solutions" className="reveal flex scroll-mt-24 flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className={sectionHeading}>Problems I solve</h2>
            <p className="text-[17px] text-body">Pick the one that sounds like your business.</p>
          </div>
          <ProblemPicker problems={PROBLEMS} inquiryHref={INQUIRY_HREF} />
        </section>

        <section id="work" className="flex scroll-mt-24 flex-col gap-10">
          {PROJECTS.map((p) => (
            <div
              key={p.name}
              className="reveal -mx-6 flex flex-col gap-7 bg-rock px-6 py-14 text-rock-text sm:-mx-8 sm:px-8 lg:-mx-6 lg:rounded-3xl lg:px-10 lg:py-14"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-[44px]">
                    {p.name}
                  </h2>
                  <p className="text-[15px] font-semibold text-rock-accent">Client work · {p.kind}</p>
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white px-5 py-3 font-bold text-rock transition hover:-translate-y-0.5 hover:bg-rock-accent"
                >
                  Visit live site <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div className="lift overflow-hidden rounded-2xl border border-rock-raised">
                <div className="flex items-center gap-3 bg-rock-raised px-3.5 py-2.5">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#5a5146]" />
                    <span className="size-2.5 rounded-full bg-[#5a5146]" />
                    <span className="size-2.5 rounded-full bg-[#5a5146]" />
                  </span>
                  <span className="flex-1 truncate rounded-md bg-rock px-2.5 py-1 text-xs text-rock-muted">
                    {p.url.replace(/^https?:\/\//, "").replace(/^www\./, "")}
                  </span>
                </div>
                <Image
                  src={p.image}
                  alt={p.alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 900px, 100vw"
                  className="aspect-video w-full object-cover object-top sm:aspect-[2/1]"
                />
              </div>
              <dl className="grid items-center gap-4 text-[15px] leading-relaxed md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                <div className="rounded-xl bg-[#221e17] p-5">
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-rock-muted">Before</dt>
                  <dd className="mt-2">{p.before}</dd>
                </div>
                <span aria-hidden="true" className="hidden text-3xl text-rock-accent md:block">
                  →
                </span>
                <div className="rounded-xl bg-accent-soft p-5 text-[#3f2a1e]">
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-accent-deep">Now</dt>
                  <dd className="mt-2">{p.now}</dd>
                </div>
              </dl>
              {p.result && <p className="font-semibold text-rock-accent">{p.result}</p>}
              <ul className="flex flex-wrap gap-1.5">
                {p.features.map((f) => (
                  <li key={f} className="rounded-full bg-rock-raised px-3 py-1 text-xs font-semibold">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="reveal flex flex-col gap-5">
            <h3 className="font-display text-[22px] font-bold">Also built</h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {MORE_WORK.map((w) => (
                <li key={w.name} className={`${panel} lift flex flex-col gap-3 p-5`}>
                  <w.Logo />
                  {w.url ? (
                    <a
                      href={w.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start font-bold hover:text-accent-ink"
                    >
                      {w.name} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="font-bold">{w.name}</span>
                  )}
                  <p className="text-[15px] leading-relaxed text-muted">{w.what}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {TESTIMONIALS.length > 0 && (
          <section id="testimonials" aria-label="What clients say" className="reveal flex scroll-mt-24 flex-col gap-6">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col gap-4 border-l-4 border-accent pl-6 sm:pl-8">
                {t.sample && (
                  <span className="self-start rounded-full border border-dashed border-accent-ink px-2.5 py-0.5 text-xs font-semibold text-accent-ink">
                    Sample review — replace before publishing
                  </span>
                )}
                <blockquote className="font-display text-2xl font-bold leading-[1.25] tracking-[-0.02em] text-ink sm:text-[30px]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="text-[15px] text-muted">
                  <span className="font-semibold text-ink">{t.name}</span>, {t.role}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <section id="process" className="reveal flex scroll-mt-24 flex-col gap-8">
          <h2 className={sectionHeading}>How it works</h2>
          <ProcessSteps steps={STEPS} />
        </section>

        <section id="faq" className="reveal flex scroll-mt-24 flex-col gap-2">
          <h2 className={`${sectionHeading} mb-4`}>Questions owners ask</h2>
          <div className={`${panel} divide-y divide-edge px-5`}>
            {FAQS.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-xl text-accent-ink transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="on-accent reveal relative grid scroll-mt-24 items-center gap-10 overflow-hidden rounded-3xl bg-accent px-8 pb-28 pt-12 text-white sm:px-12 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_340px]"
        >
          <Strata className="absolute inset-x-0 bottom-0 h-24" layers={["#ffffff2e", "#ffffff42"]} base="#17140f" />
          <div className="relative flex flex-col items-start gap-4">
            <h2 className="relative font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[44px]">
              What’s taking up most of your time?
            </h2>
            <p className="relative max-w-xl text-lg text-[#fff1e8]">
              Tell me about it in a few lines, and I’ll reply with a simple way software could handle it. No commitment.
            </p>
            <a
              href={INQUIRY_HREF}
              className="relative rounded-xl bg-rock px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-black"
            >
              Tell me your biggest time‑waster
            </a>
            <p className="relative text-[15px] text-[#fff1e8]">
              Or email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </p>
            {(PHONE || MESSENGER_URL) && (
              <p className="relative flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#fff1e8]">
                {PHONE && (
                  <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="underline underline-offset-4 hover:text-white">
                    Call {PHONE}
                  </a>
                )}
                {MESSENGER_URL && (
                  <a href={MESSENGER_URL} className="underline underline-offset-4 hover:text-white">
                    Message on Messenger
                  </a>
                )}
              </p>
            )}
          </div>

          <ContactDemo />
        </section>

        <footer className="flex flex-col gap-8 border-t border-edge pt-10 text-sm text-muted sm:gap-10 sm:pt-12">
          <div className="grid gap-8 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-10">
            <div className="flex flex-col gap-3">
              <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                BuildWise <span className="font-sans text-[15px] font-semibold text-muted">· Built on the Rock</span>
              </p>
              <p className="max-w-[34ch] leading-relaxed">
                Software for small businesses, by Erle Daniel Sudario in Cabadbaran City, Philippines.
              </p>
              <p className="flex items-center gap-2 font-semibold text-ink">
                <span aria-hidden="true" className="size-2 rounded-full bg-live" />
                Available for new projects
              </p>
            </div>

            {/* Two short link lists side by side, also on phones. Messenger and phone appear once filled in at the top of this file. */}
            <div className="grid grid-cols-2 gap-8 sm:contents">
              <nav aria-label="Get in touch" className="flex flex-col gap-1">
                <p className="text-xs font-bold text-subtle">Get in touch</p>
                <ul className="flex flex-col font-semibold text-ink">
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex min-h-11 items-center hover:text-accent-ink sm:min-h-9"
                    >
                      Email
                    </a>
                  </li>
                  {MESSENGER_URL && (
                    <li>
                      <a
                        href={MESSENGER_URL}
                        className="inline-flex min-h-11 items-center hover:text-accent-ink sm:min-h-9"
                      >
                        Messenger
                      </a>
                    </li>
                  )}
                  {PHONE && (
                    <li>
                      <a
                        href={`tel:${PHONE.replace(/\s/g, "")}`}
                        className="inline-flex min-h-11 items-center hover:text-accent-ink sm:min-h-9"
                      >
                        {PHONE}
                      </a>
                    </li>
                  )}
                  <li>
                    <a href={GITHUB_URL} className="inline-flex min-h-11 items-center hover:text-accent-ink sm:min-h-9">
                      GitHub ↗
                    </a>
                  </li>
                </ul>
              </nav>
              <nav aria-label="On this page" className="flex flex-col gap-1">
                <p className="text-xs font-bold text-subtle">On this page</p>
                <ul className="flex flex-col font-semibold text-ink">
                  {[
                    ["#solutions", "Solutions"],
                    ["#work", "Work"],
                    ["#process", "How it works"],
                    ["#faq", "Questions"],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <a href={href} className="inline-flex min-h-11 items-center hover:text-accent-ink sm:min-h-9">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <figure className="flex flex-col gap-2 rounded-2xl bg-card px-6 py-5">
            <blockquote className="font-display text-lg font-bold leading-snug text-ink">
              “Everyone then who hears these words of mine and does them will be like a wise man who built his house on
              the rock.”
            </blockquote>
            <figcaption className="text-subtle">Matthew 7:24 (ESV)</figcaption>
          </figure>

          <div className="flex items-center justify-between gap-4 border-t border-edge pt-2 text-subtle">
            <p>© 2026 BuildWise</p>
            <a
              href="#about"
              className="-mr-2 inline-flex min-h-11 items-center whitespace-nowrap px-2 font-semibold text-ink hover:text-accent-ink"
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
