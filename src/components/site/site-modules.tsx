import { useId, useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cloud,
  Gamepad2,
  GraduationCap,
  HardHat,
  Headphones,
  Home,
  MapPin,
  Search,
  Smartphone,
  Tv,
  Users,
  Wifi,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionEyebrow } from "@/components/site/site-shared";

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

export function AddressChecker() {
  const id = useId();
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  function validate(value: string) {
    const trimmed = value.trim();
    if (trimmed.length < 5) return "Enter a street address or postal code (at least 5 characters).";
    if (!/\d/.test(trimmed)) return "Include a street number or postal code digits.";
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = validate(address);
    setError(message);
    setResult(message ? null : address.trim());
  }

  return (
    <form className="address-checker" noValidate onSubmit={handleSubmit}>
      <label htmlFor={id}><MapPin aria-hidden="true" /> Check serviceability</label>
      <div className="address-checker-row">
        <Input
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={Boolean(error)}
          autoComplete="street-address"
          id={id}
          onChange={(event) => {
            setAddress(event.currentTarget.value);
            if (error) setError(validate(event.currentTarget.value));
          }}
          placeholder="Street address or postal code"
          value={address}
        />
        <Button type="submit">Check <ArrowRight aria-hidden="true" /></Button>
      </div>
      {error ? <p className="field-error" id={`${id}-error`} role="alert">{error}</p> : null}
      {result ? (
        <p className="address-result" role="status">
          <span aria-hidden="true" className="tele-dot" />
          <span>
            <strong>Preliminary match for {result}.</strong> Fiber and cable options may be available. Our team confirms
            the exact service at your address — <Link to="/contact">send an enquiry</Link>.
          </span>
        </p>
      ) : (
        <p className="address-hint">Demonstration checker. Final availability is confirmed by our team.</p>
      )}
    </form>
  );
}

const tiers = [
  {
    name: "Gigabit Fiber",
    tag: "Symmetrical",
    speed: "1,000",
    unit: "Mbps up & down",
    price: "$79",
    rows: [
      ["Service", "$79.00"],
      ["Gateway (Wi-Fi 6, included)", "$0.00"],
      ["Installation", "$0.00"],
      ["Data cap", "None"],
    ],
    total: "$79 / month",
    featured: true,
  },
  {
    name: "Everyday Ultra",
    tag: "Streaming & work",
    speed: "300",
    unit: "Mbps down · 30 up",
    price: "$49",
    rows: [
      ["Service", "$49.00"],
      ["Gateway (Wi-Fi 6, included)", "$0.00"],
      ["Installation", "$0.00"],
      ["Data cap", "None"],
    ],
    total: "$49 / month",
    featured: false,
  },
];

export function TierComparison() {
  return (
    <section className="tiers site-container" aria-labelledby="tiers-heading">
      <div className="tiers-head">
        <SectionEyebrow>TRANSPARENT PRICING</SectionEyebrow>
        <h2 className="section-heading" id="tiers-heading">Two tiers. The price you see is the price you pay.</h2>
        <p>No equipment rental fees. No contract lock-in. Example pricing shown — confirmed for your address.</p>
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
            <p className="tier-total num">{tier.total}</p>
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
          <Button asChild size="sm"><Link to="/contact">Ask about this plan <ArrowRight aria-hidden="true" /></Link></Button>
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
  ["Rental fee", "$0 — included with service"],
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
      { question: "Are there equipment rental fees?", answer: "No. The Wi-Fi 6 gateway is included with service, and your monthly price is itemised before you commit." },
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
