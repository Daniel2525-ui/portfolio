import Image from "next/image";
import { BrandMark } from "./brand-mark";
import { MobileSectionNav, SectionNav } from "./section-nav";
import { ChaosToCalm } from "./chaos-to-calm";
import { SweetNibletsLogo, UDaysLogo } from "./project-logos";
import { ContactForm } from "./contact-form";
import { ProblemPicker } from "./problem-picker";
import { ProcessSteps } from "./process-steps";
import { Headline, MagneticLink, ScrollScale } from "./motion-bits";
import { BeforeAfter } from "./before-after";
import { AttendanceScene, HouseScene, PosScene } from "./built-scenes";
import { Faq } from "./faq";
import type { FaqSceneName } from "./faq-scenes";
import { CONTACT_EMAIL } from "./contact-email";
import { wash, washCard } from "./scene-styles";

const GITHUB_URL = "https://github.com/Daniel2525-ui";

// Optional details: each one appears on the site only once it is filled in.
const SCHOOL: string = ""; // e.g. "Father Saturnino Urios University"
const EXPECTED_GRADUATION: string = ""; // e.g. "2027"
const PHONE: string = ""; // e.g. "0912 345 6789"
const MESSENGER_URL: string = ""; // e.g. "https://m.me/yourpage"
const FACEBOOK_URL: string = "https://www.facebook.com/erledaniel.sudario"; // e.g. "https://www.facebook.com/yourname"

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
    image: "/work/domicilio.webp",
    alt: "Domicilio de Villanueva home page",
    before:
      "Guests had to message to ask which dates were free, then send payment screenshots in chat. Staff kept track of requests, payments and walk-ins across conversations.",
    now: "Guests see which rooms and event spaces are free, book online and upload their payment screenshot. Their dates are held while they pay. Staff check payments, add walk-ins and see every space on one calendar.",
    result: "",
    pains: ["Dates asked by message", "Payments sent as screenshots", "Requests spread across chats"],
    // Each feature needs a sample screen with the same name in app/work-screens.tsx.
    features: ["Online booking", "Payment upload", "Staff inbox", "Calendar of all spaces", "Automatic emails", "Guest reviews"],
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
      ["Egg tarts", "8 left"],
      ["Butter", "Low"],
      ["Cookie boxes", "OK"],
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

// Every "tell me about it" button leads to the contact form.
const INQUIRY_HREF = "#contact";

const MORE_WORK = [
  {
    name: "Sweet Niblets POS",
    Logo: SweetNibletsLogo,
    Scene: PosScene,
    tint: "#c9ecee",
    what: "Point of sale and inventory for a shop that sells egg tarts, donuts and cookies. Each sale works out the change and deducts the stock it uses, boxes included. Low stock is flagged, and the daily report shows revenue and the top seller.",
  },
  {
    name: "CITEC UDays attendance",
    Logo: UDaysLogo,
    Scene: AttendanceScene,
    tint: "#e0d6fa",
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

const FAQS: { q: string; icon: string; a: string; scene: FaqSceneName }[] = [
  {
    q: "Who will I be working with?",
    scene: "person",
    icon: "M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8M4 21a8 8 0 0 1 16 0",
    a: `Me, Erle Daniel Sudario. I'm an Information Technology student${STUDYING ? ` ${STUDYING}` : ""}, and I build every project myself, so you always talk to the person doing the work.`,
  },
  {
    q: "Do I need to know anything technical?",
    scene: "plain",
    icon: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z",
    a: "No. You tell me how your business works, and I handle the technical side and explain things in plain language.",
  },
  {
    q: "How much does it cost?",
    scene: "price",
    icon: "M7 21V3h6a5 5 0 0 1 0 10H7M4 7h16M4 10h16",
    a: "Every business is different, so I give you a price after a short conversation about what you need.",
  },
  {
    q: "Do I own the website or system?",
    scene: "own",
    icon: "M11 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0M11.8 11.8L4 19.6V21h3v-2h2v-2h2l1.6-1.6",
    a: "It is built for your business and runs under your name. We agree on hosting and handover before work starts.",
  },
  {
    q: "What happens after launch?",
    scene: "after",
    icon: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4.9 4.9l4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3",
    a: "Your team is shown how to use it, and I stay on for fixes and changes as your business grows.",
  },
];

const sectionHeading = "font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[36px]";
const HEADLINE = ["Software", "that", "gives", "you", "your", "time", "back."];

// The rock-layer motif (a solid foundation): wavy rock layers, the lowest one in the accent color.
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
      <MobileSectionNav />
      <header className="relative flex flex-col gap-6 bg-rock text-rock-text lg:sticky lg:top-0 lg:h-screen lg:w-[380px] lg:shrink-0 lg:justify-between lg:px-10 lg:py-16 xl:w-[420px] xl:px-12">
        <div className="flex flex-col gap-5 lg:gap-8">
          <div className="flex flex-col gap-5 lg:gap-3.5">
            {/* Logo above the name in the sidebar; on phones it lives in the top bar instead. */}
            <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3.5">
              <BrandMark className="hidden size-[88px] shrink-0 lg:block" />
              <div className="flex flex-col gap-1.5 lg:gap-3.5">
                {/* On phones the top bar already shows the name, so the heading is kept for screen readers only. */}
                <h1 className="sr-only font-display font-extrabold tracking-[-0.03em] text-white lg:not-sr-only lg:text-[46px] lg:leading-none">
                  Wisdom Builds
                </h1>
                <p className="hidden text-[15px] font-bold text-rock-accent lg:block">By wisdom a house is built</p>
                <p className="hidden text-lg font-medium lg:block">Software for small businesses</p>
              </div>
            </div>
            {/* Sidebar only: on phones the top bar is all that shows above the content. */}
            <div className="hidden flex-col items-start gap-3.5 lg:flex">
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
              <p className="flex items-center gap-2 text-sm font-semibold lg:text-[15px]">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-rock-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                I reply within one working day
              </p>
            </div>
          </div>
          <SectionNav />
        </div>
        {/* Sits in the sidebar's bottom padding, so it never pushes the links off short screens. */}
        <Strata className="absolute inset-x-0 bottom-2 hidden h-12 lg:block" layers={["#2e2820", "#3a3228"]} />
      </header>


      <main className="@container mx-auto flex w-full min-w-0 overflow-x-clip max-w-[1000px] flex-1 flex-col gap-24 px-5 pb-12 pt-10 sm:px-8 sm:py-16 lg:px-14 lg:py-24">
        <section id="about" aria-label="About" className="flex scroll-mt-24 flex-col gap-10">
          <div className="grid items-center gap-12 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="flex flex-col gap-6">
              <Headline
                words={HEADLINE}
                accentFrom={4}
                className="font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[56px] xl:text-[60px]"
              />
              <p className="intro text-lg leading-[1.7] text-body">
                Wisdom Builds is my company, based in Cabadbaran City, Philippines. I replace manual, message-by-message
                work with a website your customers enjoy and simple tools your team runs the day from. You deal with one
                person, from the first talk to launch and after.
              </p>
              <div className="intro flex flex-wrap items-center gap-3">
                <MagneticLink
                  href={INQUIRY_HREF}
                  className="rounded-xl bg-accent px-5 py-3.5 font-bold text-white transition-colors hover:bg-accent-deep"
                >
                  Tell me what slows you down
                </MagneticLink>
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
              className="reveal -mx-5 flex flex-col gap-7 bg-rock px-5 py-14 text-rock-text sm:-mx-8 sm:px-8 lg:-mx-6 lg:rounded-3xl lg:px-10 lg:py-14"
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
              <ScrollScale className="w-full">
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
              </ScrollScale>
              <BeforeAfter before={p.before} now={p.now} pains={p.pains} features={p.features} />
              {p.result && <p className="font-semibold text-rock-accent">{p.result}</p>}
            </div>
          ))}

          <div className="reveal flex flex-col gap-5">
            <h3 className="font-display text-[22px] font-bold">Also built</h3>
            <ul className="grid gap-4 @2xl:grid-cols-2">
              {MORE_WORK.map((w) => (
                <li key={w.name} className={`${washCard} lift flex flex-col`} style={wash(w.tint)}>
                  <div className="flex flex-col gap-3 px-6 pt-6">
                    <div className="flex items-center gap-3">
                      <w.Logo />
                      {w.url ? (
                        <a href={w.url} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-accent-ink">
                          {w.name} <span aria-hidden="true">↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className="font-bold">{w.name}</span>
                      )}
                    </div>
                    <p className="text-[15px] leading-relaxed text-muted">{w.what}</p>
                  </div>
                  <div className="mx-auto mt-auto w-full max-w-[480px]">
                    <w.Scene />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {TESTIMONIALS.length > 0 && (
          <section id="testimonials" aria-label="What clients say" className="reveal flex scroll-mt-24 flex-col gap-6">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className={`${washCard} grid items-end @2xl:grid-cols-[1.35fr_1fr]`} style={wash("#fbd9b5")}>
                <div className="flex flex-col gap-4 self-center p-6 pb-0 sm:p-9">
                  {t.sample && (
                    <span className="self-start rounded-full border border-dashed border-accent-ink px-2.5 py-0.5 text-xs font-semibold text-accent-ink">
                      Sample review — replace before publishing
                    </span>
                  )}
                  <blockquote className="font-display text-2xl font-bold leading-[1.27] tracking-[-0.02em] text-ink sm:text-[25px]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="text-[15px] text-muted">
                    <span className="font-semibold text-ink">{t.name}</span>, {t.role}
                  </figcaption>
                </div>
                <HouseScene className="mx-auto w-full max-w-[360px]" />
              </figure>
            ))}
          </section>
        )}

        <section id="process" className="reveal flex scroll-mt-24 flex-col gap-8">
          <h2 className={sectionHeading}>How it works</h2>
          <ProcessSteps steps={STEPS} />
        </section>

        <section
          id="faq"
          className="reveal scroll-mt-24"
        >
          <Faq
            faqs={FAQS}
            intro={
              <>
                <h2 className={sectionHeading}>Questions owners ask</h2>
                <p className="max-w-[40ch] text-[17px] leading-relaxed text-muted">
                  Plain answers to what business owners usually ask before we start.
                </p>
              </>
            }
            // For anything the list doesn't cover.
            ask={
              <div className="flex flex-col px-6 py-5">
                <p className="font-semibold text-white">Still wondering about something?</p>
                <a
                  href={INQUIRY_HREF}
                  className="inline-flex min-h-11 items-center self-start text-[15px] font-bold text-rock-accent hover:text-white"
                >
                  Ask me directly →
                </a>
              </div>
            }
          />
        </section>

        <section
          id="contact"
          className="on-accent reveal @container relative scroll-mt-24 overflow-hidden rounded-3xl bg-accent px-5 pb-28 pt-12 text-white sm:px-12 sm:pt-14"
        >
          <Strata className="absolute inset-x-0 bottom-0 h-24" layers={["#ffffff2e", "#ffffff42"]} base="#17140f" />
          <ContactForm email={CONTACT_EMAIL}>
            <div className="relative flex flex-col items-start gap-4">
              <h2 className="relative font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[44px]">
                What’s taking up most of your time?
              </h2>
              <p className="relative max-w-xl text-lg text-[#fff1e8]">
                Tell me about it in a few lines, and I’ll reply with a simple way software could handle it. No commitment.
              </p>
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
          </ContactForm>
        </section>

        <footer className="flex flex-col gap-8 border-t border-edge pt-10 text-sm text-muted sm:gap-10 sm:pt-12">
          <div className="grid gap-8 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-10">
            <div className="flex flex-col gap-3">
              <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                Wisdom Builds{" "}
                <span className="block font-sans text-[15px] font-semibold text-muted sm:inline">
                  <span className="hidden sm:inline">· </span>By wisdom a house is built
                </span>
              </p>
              <p className="max-w-[34ch] leading-relaxed">
                Software for businesses, by Erle Daniel Sudario in Cabadbaran City, Philippines.
              </p>
              <p className="flex items-center gap-2 font-semibold text-ink">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-accent-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                I reply within one working day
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
                  {FACEBOOK_URL && (
                    <li>
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center hover:text-accent-ink sm:min-h-9"
                      >
                        Facebook ↗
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
              “By wisdom a house is built, and by understanding it is established; by knowledge the rooms are filled
              with all precious and pleasant riches.”
            </blockquote>
            <figcaption className="text-subtle">Proverbs 24:3–4 (ESV)</figcaption>
          </figure>

          <div className="flex items-center justify-between gap-4 border-t border-edge pt-2 text-subtle">
            <p>© 2026 Wisdom Builds</p>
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
