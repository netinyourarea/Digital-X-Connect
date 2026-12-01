import { useMemo, useState } from "react";
import {
  ArrowRight,
  Cloud,
  Gamepad2,
  GraduationCap,
  HardHat,
  Headphones,
  Home,
  Phone,
  Search,
  Smartphone,
  Tv,
  Users,
  Wifi,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { CallButton, SectionEyebrow } from "@/components/site/site-shared";

/* ---------- Telemetry badges ---------- */

export function TelemetryBadges({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  return (
    <ul className={`tele-badges tele-badges--${tone}`} aria-label="Network highlights">
      {items.map((item) => (
        <li className="tele-badge" key={item}>
          <span aria-hidden="true" className="tele-dot" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function NetworkStatusBadge() {
  return (
    <p className="ping-badge" role="status">
      <span aria-hidden="true" className="ping-dot" />
      <span>All systems operational</span>
      <span className="ping-latency num">4 ms core latency</span>
    </p>
  );
}

/* ---------- Home ---------- */

export function CallToCheck() {
  return (
    <div className="address-checker">
      <p className="address-checker-title"><Phone aria-hidden="true" /> Check serviceability by phone</p>
      <p className="address-hint">Give our team your address and they will confirm what is available while you are on the line.</p>
      <CallButton className="button-contrast" size="lg" />
    </div>
  );
}

const tiers = [
  {
    name: "Gigabit Fiber",
    tag: "Symmetrical",
    speed: "1,000",
    unit: "Mbps up & down",
    rows: [
      ["Speed", "1,000 Mbps up & down"],
      ["Gateway", "Wi-Fi 6, included"],
      ["Contract", "None"],
      ["Data cap", "None"],
    ],
    featured: true,
  },
  {
    name: "Everyday Ultra",
    tag: "Streaming & work",
    speed: "300",
    unit: "Mbps down · 30 up",
    rows: [
      ["Speed", "300 Mbps down · 30 up"],
      ["Gateway", "Wi-Fi 6, included"],
      ["Contract", "None"],
      ["Data cap", "None"],
    ],
    featured: false,
  },
];

export function TierComparison() {
  return (
    <section className="tiers site-container" aria-labelledby="tiers-heading">
      <div className="tiers-head">
        <SectionEyebrow>COMPARE THE TIERS</SectionEyebrow>
        <h2 className="section-heading" id="tiers-heading">Two tiers. Nothing hidden.</h2>
        <p>No equipment rental fees. No contract lock-in. Plan details are confirmed for your address.</p>
      </div>
      <div className="tier-grid">
        {tiers.map((tier) => (
          <article className={`tier-card${tier.featured ? " is-featured" : ""}`} key={tier.name}>
            <header>
              <h3>{tier.name}</h3>
              <span className="tier-tag">{tier.tag}</span>
            </header>
            <p className="tier-speed"><span className="num">{tier.speed}</span><small>{tier.unit}</small></p>
            <dl className="tier-breakdown">
              {tier.rows.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd className="num">{value}</dd></div>
              ))}
            </dl>
            <ul className="tier-promises">
              <li>No hidden equipment rental fees</li>
              <li>No contract lock-in — cancel any time</li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

const lastMileSteps = [
  { time: "Day 0", title: "Address confirmed", body: "We verify the line and the best route into your home before booking." },
  { time: "2-hour window", title: "Scheduled arrival", body: "Pick a two-hour arrival window. Your technician calls ahead on the way." },
  { time: "Inside", title: "Clean internal fiber routing", body: "Cable is run along trim and through existing paths, then tidied and secured." },
  { time: "Handover", title: "Tested in every room", body: "Speed and Wi-Fi tested room by room before the technician leaves." },
];

export function LastMileGuarantee() {
  return (
    <section className="last-mile site-container" aria-labelledby="last-mile-heading">
      <div className="last-mile-head">
        <SectionEyebrow>THE LAST MILE GUARANTEE</SectionEyebrow>
        <h2 className="section-heading" id="last-mile-heading">Arrive on time. Leave it tidy.</h2>
      </div>
      <ol className="last-mile-list">
        {lastMileSteps.map((step, index) => (
          <li key={step.title}>
            <span className="last-mile-index num">{String(index + 1).padStart(2, "0")}</span>
            <span className="last-mile-time">{step.time}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Internet ---------- */

const householdSizes = [
  { value: 1, label: "1–2 people" },
  { value: 2, label: "3–4 people" },
  { value: 3, label: "5+ people" },
];
const usageLevels = [
  { value: 0, label: "Browsing & streaming", icon: Tv },
  { value: 1, label: "Remote work & calls", icon: Home },
  { value: 2, label: "Competitive gaming & 4K", icon: Gamepad2 },
];

function recommend(size: number, usage: number) {
  const score = size + usage;
  if (score <= 2) return { plan: "Everyday Ultra", speed: "300 Mbps", note: "Comfortable for streaming, calls and a handful of devices." };
  if (score <= 3) return { plan: "Everyday Ultra + Wi-Fi 6 mesh", speed: "300 Mbps", note: "Add mesh nodes so every room keeps a strong signal." };
  return { plan: "Gigabit Fiber", speed: "1,000 Mbps", note: "Symmetrical speeds for uploads, cloud work, gaming and many simultaneous streams." };
}

export function SpeedMatrix() {
  const [size, setSize] = useState(1);
  const [usage, setUsage] = useState(1);
  const rec = useMemo(() => recommend(size, usage), [size, usage]);

  return (
    <section className="matrix site-container" aria-labelledby="matrix-heading">
      <div className="matrix-head">
        <SectionEyebrow>SPEED RECOMMENDATION MATRIX</SectionEyebrow>
        <h2 className="section-heading" id="matrix-heading">Match your household to the right speed.</h2>
      </div>
      <div className="matrix-body">
        <fieldset className="matrix-group">
          <legend>Household size</legend>
          <div className="matrix-options">
            {householdSizes.map((option) => (
              <button
                aria-pressed={size === option.value}
                className="matrix-option"
                key={option.value}
                onClick={() => setSize(option.value)}
                type="button"
              >
                <Users aria-hidden="true" /> {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="matrix-group">
          <legend>How you use it most</legend>
          <div className="matrix-options">
            {usageLevels.map((option) => (
              <button
                aria-pressed={usage === option.value}
                className="matrix-option"
                key={option.value}
                onClick={() => setUsage(option.value)}
                type="button"
              >
                <option.icon aria-hidden="true" /> {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="matrix-result" role="status">
          <span className="matrix-result-label">RECOMMENDED</span>
          <strong>{rec.plan}</strong>
          <span className="matrix-speed num">{rec.speed}</span>
          <p>{rec.note}</p>
          <CallButton size="sm" />
        </div>
      </div>
    </section>
  );
}

const gatewaySpecs = [
  ["Wi-Fi standard", "Wi-Fi 6 (802.11ax)"],
  ["Coverage", "Whole-home mesh, add nodes as needed"],
  ["Latency", "Under 10 ms to our core network"],
  ["Ports", "4 × 1 GbE + 1 × 2.5 GbE"],
  ["Equipment", "Included with service"],
];

export function GatewaySpecs() {
  return (
    <section className="gateway">
      <div className="gateway-inner site-container">
        <div className="gateway-copy">
          <SectionEyebrow>HARDWARE &amp; WI-FI 6</SectionEyebrow>
          <h2 className="section-heading">A gateway built for every room.</h2>
          <p>Every install includes a Wi-Fi 6 gateway with whole-home mesh coverage and a latency guarantee, so calls and games stay steady.</p>
          <p className="gateway-latency"><Wifi aria-hidden="true" /><span className="num">&lt; 10 ms</span> latency guarantee</p>
        </div>
        <dl className="gateway-specs">
          {gatewaySpecs.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Cable TV ---------- */

const channels = [
  { name: "Northline Sports 1", category: "Sports", hd: true },
  { name: "Gridiron Network", category: "Sports", hd: true },
  { name: "Match Day Live", category: "Sports", hd: true },
  { name: "Daily Report 24", category: "News", hd: true },
  { name: "World Briefing", category: "News", hd: true },
  { name: "Local Today", category: "News", hd: false },
  { name: "Prime Stories", category: "Entertainment", hd: true },
  { name: "Comedy Central Hall", category: "Entertainment", hd: true },
  { name: "Reality Row", category: "Entertainment", hd: false },
  { name: "Cinema Gold HD", category: "Premium HD", hd: true },
  { name: "Signature Series HD", category: "Premium HD", hd: true },
  { name: "Documentary Plus HD", category: "Premium HD", hd: true },
];
const categories = ["All", "Sports", "News", "Entertainment", "Premium HD"] as const;

export function ChannelLineup() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const visible = channels.filter(
    (channel) =>
      (category === "All" || channel.category === category) &&
      channel.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="lineup site-container" aria-labelledby="lineup-heading">
      <div className="lineup-head">
        <SectionEyebrow>POPULAR CHANNEL LINEUP</SectionEyebrow>
        <h2 className="section-heading" id="lineup-heading"><span className="num">200+</span> HD channels. Search the sample.</h2>
        <p>A sample of popular channels. Lineups vary by area — ask for the current list for your address.</p>
      </div>
      <div className="lineup-controls">
        <div className="lineup-search">
          <Search aria-hidden="true" />
          <Input
            aria-label="Search channels"
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search channels"
            type="search"
            value={query}
          />
        </div>
        <div className="lineup-filters" role="group" aria-label="Filter by category">
          {categories.map((item) => (
            <button aria-pressed={category === item} className="matrix-option" key={item} onClick={() => setCategory(item)} type="button">
              {item}
            </button>
          ))}
        </div>
      </div>
      {visible.length ? (
        <ul className="lineup-grid">
          {visible.map((channel) => (
            <li key={channel.name}>
              <span>{channel.name}</span>
              <small>{channel.category}{channel.hd ? " · HD" : ""}</small>
            </li>
          ))}
        </ul>
      ) : (
        <p className="lineup-empty" role="status">No channels match “{query}”. Try another name or category.</p>
      )}
    </section>
  );
}

const dvrStats = [
  { icon: Cloud, value: "500", unit: "hrs", label: "Cloud DVR storage" },
  { icon: Tv, value: "6", unit: "streams", label: "Simultaneous multi-room" },
  { icon: Smartphone, value: "iOS · Android", unit: "", label: "Mobile app compatible" },
];

export function DvrBreakdown() {
  return (
    <section className="dvr">
      <div className="dvr-inner site-container">
        <div className="dvr-head">
          <SectionEyebrow>CLOUD DVR &amp; MULTI-ROOM</SectionEyebrow>
          <h2 className="section-heading">Record everything. Watch anywhere in the house.</h2>
        </div>
        <ul className="dvr-stats">
          {dvrStats.map((stat) => (
            <li key={stat.label}>
              <stat.icon aria-hidden="true" />
              <p className="num"><strong>{stat.value}</strong> {stat.unit}</p>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

const roadmapItems = [
  { period: "Phase 1", title: "Neighbourhood fiber upgrades", body: "Replacing aging cable runs with fiber on the busiest local routes." },
  { period: "Phase 2", title: "Community Wi-Fi access points", body: "Free public Wi-Fi at libraries, parks and community centres." },
  { period: "Phase 3", title: "Rural & edge-of-network reach", body: "Extending the network to homes that are currently underserved." },
];

export function CommunityRoadmap() {
  return (
    <section className="roadmap site-container" aria-labelledby="roadmap-heading">
      <div className="roadmap-head">
        <SectionEyebrow>COMMUNITY INFRASTRUCTURE ROADMAP</SectionEyebrow>
        <h2 className="section-heading" id="roadmap-heading">We build where we live.</h2>
        <p>Our philosophy is simple: a network is only as good as the community it serves. Investment follows the neighbourhoods we answer to.</p>
      </div>
      <ol className="roadmap-list">
        {roadmapItems.map((item) => (
          <li key={item.title}>
            <span className="roadmap-period">{item.period}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const commitments = [
  { icon: GraduationCap, title: "Certified technicians", body: "Every technician completes structured fiber, safety and customer-communication training before a first visit." },
  { icon: HardHat, title: "Respect for your home", body: "Shoe covers, tidy routing and a walkthrough before we leave." },
  { icon: Headphones, title: "Customer-first support", body: "Real people, clear answers, and follow-up until the issue is resolved." },
];

export function SupportCommitment() {
  return (
    <section className="commitments site-container" aria-labelledby="commitments-heading">
      <div className="commitments-head">
        <SectionEyebrow>TRAINING &amp; SUPPORT</SectionEyebrow>
        <h2 className="section-heading" id="commitments-heading">Trained to fix it right, first time.</h2>
      </div>
      <div className="commitments-grid">
        {commitments.map((item) => (
          <article key={item.title}>
            <item.icon aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

const faqGroups = [
  {
    topic: "Billing",
    items: [
      { question: "Are there equipment rental fees?", answer: "No. The Wi-Fi 6 gateway is included with service, and everything is itemised before you commit." },
      { question: "Is there a contract?", answer: "No contract lock-in. You can change or cancel your service at any time." },
    ],
  },
  {
    topic: "Moving Service",
    items: [
      { question: "Can I take my service when I move?", answer: "Tell us your new address and we will check availability and arrange a transfer visit if service is available there." },
      { question: "How much notice do you need?", answer: "Ideally two weeks, so we can schedule your installation window around your move." },
    ],
  },
  {
    topic: "Outage Alerts",
    items: [
      { question: "How will I know about an outage?", answer: "We send alerts by email or text when a local outage is detected, with updates until service is restored." },
      { question: "What should I do if my service is down?", answer: "Restart your gateway first. If it stays offline, contact us and we will check your line remotely." },
    ],
  },
  {
    topic: "Installation",
    items: [
      { question: "How long is the arrival window?", answer: "We schedule a two-hour arrival window and your technician calls ahead." },
      { question: "Will cables be visible?", answer: "We route fiber cleanly along existing paths and trim, and tidy the run before leaving." },
    ],
  },
];

export function FaqGroups() {
  const [active, setActive] = useState(faqGroups[0]!.topic);
  const group = faqGroups.find((item) => item.topic === active) ?? faqGroups[0]!;

  return (
    <div className="faq-groups">
      <div className="faq-topics" role="group" aria-label="FAQ topics">
        {faqGroups.map((item) => (
          <button aria-pressed={active === item.topic} className="matrix-option" key={item.topic} onClick={() => setActive(item.topic)} type="button">
            {item.topic}
          </button>
        ))}
      </div>
      <Accordion className="faq-list" collapsible key={group.topic} type="single">
        {group.items.map((item, index) => (
          <AccordionItem key={item.question} value={`${group.topic}-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent className="faq-answer">{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

/* ---------- Extra sections ---------- */

export function CallBand({ eyebrow = "SPEAK TO A REAL PERSON", heading = "Call us. We pick up." }: { eyebrow?: string; heading?: string }) {
  return (
    <section className="cta-band">
      <div className="cta-band-inner site-container">
        <div>
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2>{heading}</h2>
          <p>Internet, cable TV or both — one call is all it takes to check your address and get started.</p>
        </div>
        <CallButton className="button-contrast" size="lg" />
      </div>
    </section>
  );
}

const statItems = [
  ["99.98%", "Network reliability"],
  ["1,000", "Mbps symmetrical fiber"],
  ["200+", "HD channels"],
  ["2 hr", "Arrival windows"],
];

export function StatsBand({ items = statItems }: { items?: string[][] }) {
  return (
    <section className="stats-band" aria-label="Northline by the numbers">
      <ul className="stats-band-inner site-container">
        {items.map(([value, label]) => (
          <li key={label}><strong className="num">{value}</strong><span>{label}</span></li>
        ))}
      </ul>
    </section>
  );
}

const whyItems = [
  { icon: Wifi, title: "Fiber that keeps up", body: "Symmetrical speeds so uploads, calls and cloud backups never fight your downloads." },
  { icon: Tv, title: "Cable TV that fits", body: "Sports, news, entertainment and premium HD, with Cloud DVR for every room." },
  { icon: Headphones, title: "People on the phone", body: "Call and talk to a real person, not a menu. Most questions are settled in one call." },
  { icon: HardHat, title: "Tidy installs", body: "Scheduled two-hour windows and clean internal fiber routing." },
  { icon: Cloud, title: "Zero data caps", body: "Stream, game and download without watching a meter." },
  { icon: Home, title: "No lock-in", body: "No contract and no equipment rental fees. Stay because it works." },
];

export function WhyNorthline() {
  return (
    <section className="why site-container" aria-labelledby="why-heading">
      <div className="why-head">
        <SectionEyebrow>WHY NORTHLINE CONNECT</SectionEyebrow>
        <h2 className="section-heading" id="why-heading">Built like a utility. Run like a neighbour.</h2>
      </div>
      <div className="why-grid">
        {whyItems.map((item) => (
          <article key={item.title}>
            <item.icon aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BundleSection() {
  return (
    <section className="bundle">
      <div className="bundle-inner site-container">
        <div>
          <SectionEyebrow>INTERNET + CABLE TV</SectionEyebrow>
          <h2 className="section-heading">One provider. One call. One bill to understand.</h2>
          <p>Bring fiber internet and cable TV together and deal with a single team for setup, support and moves.</p>
        </div>
        <ul className="bundle-list">
          <li>One installation visit for both services</li>
          <li>Wi-Fi 6 gateway and TV equipment set up together</li>
          <li>Cloud DVR and streaming apps on the same connection</li>
          <li>One phone number for support — <CallButton size="sm" variant="outline" /></li>
        </ul>
      </div>
    </section>
  );
}

const getStarted = [
  { title: "Call us", body: "Ring the number below and give us your address." },
  { title: "We confirm service", body: "We check what is available and talk through your options." },
  { title: "Pick your install window", body: "Choose a two-hour arrival window that suits you." },
  { title: "Get connected", body: "A technician installs, tests every room and walks you through it." },
];

export function GetStarted() {
  return (
    <section className="get-started site-container" aria-labelledby="get-started-heading">
      <div className="last-mile-head">
        <SectionEyebrow>HOW TO GET STARTED</SectionEyebrow>
        <h2 className="section-heading" id="get-started-heading">Four steps, one phone call.</h2>
      </div>
      <ol className="last-mile-list">
        {getStarted.map((step, index) => (
          <li key={step.title}>
            <span className="last-mile-index num">{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const speedGuide = [
  ["Video calls & browsing", "25–50 Mbps", "Everyday ultra"],
  ["4K streaming on several screens", "100–200 Mbps", "Everyday ultra"],
  ["Working from home with cloud tools", "300 Mbps", "Everyday ultra"],
  ["Gaming, large uploads, smart homes", "500+ Mbps", "Gigabit fiber"],
  ["Big households, everything at once", "1,000 Mbps", "Gigabit fiber"],
];

export function SpeedGuide() {
  return (
    <section className="speed-guide site-container" aria-labelledby="speed-guide-heading">
      <div className="matrix-head">
        <SectionEyebrow>WHAT SPEED DOES WHAT</SectionEyebrow>
        <h2 className="section-heading" id="speed-guide-heading">Speeds, in plain language.</h2>
      </div>
      <div className="speed-table" role="table" aria-label="Speed guide">
        {speedGuide.map(([use, speed, plan]) => (
          <div className="speed-row" key={use} role="row">
            <span role="cell">{use}</span>
            <span className="num" role="cell">{speed}</span>
            <span role="cell">{plan}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const interestPacks = [
  { title: "The sports fan", body: "Live games, replays and highlights across national and local sports channels." },
  { title: "The news follower", body: "Round-the-clock national, world and local news." },
  { title: "The movie night crew", body: "Premium HD cinema and series channels, with Cloud DVR to catch what you missed." },
  { title: "The whole family", body: "Kids, family and documentary programming for every age." },
];

export function InterestPacks() {
  return (
    <section className="packs site-container" aria-labelledby="packs-heading">
      <div className="matrix-head">
        <SectionEyebrow>TV FOR EVERY HOUSEHOLD</SectionEyebrow>
        <h2 className="section-heading" id="packs-heading">Find the lineup that suits you.</h2>
      </div>
      <div className="packs-grid">
        {interestPacks.map((item) => (
          <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
        ))}
      </div>
    </section>
  );
}

export function Values() {
  const values = [
    ["Reliable first", "We measure ourselves on uptime, not slogans."],
    ["Plain talk", "Clear answers, no jargon, no runaround."],
    ["Local roots", "Local crews, local investment, local accountability."],
  ];
  return (
    <section className="commitments site-container" aria-labelledby="values-heading">
      <div className="commitments-head">
        <SectionEyebrow>WHAT WE STAND FOR</SectionEyebrow>
        <h2 className="section-heading" id="values-heading">Three promises we keep.</h2>
      </div>
      <div className="commitments-grid">
        {values.map(([title, body]) => (
          <article key={title}><h3>{title}</h3><p>{body}</p></article>
        ))}
      </div>
    </section>
  );
}
