import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Cable, Headphones, House, MonitorPlay, Radio, Wifi } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY } from "@/components/site/site-data";
import { ArrowLink, EnquiryForm, SectionEyebrow, WhatsAppAction } from "@/components/site/site-shared";
import {
  AddressChecker,
  ChannelLineup,
  CommunityRoadmap,
  DvrBreakdown,
  FaqGroups,
  GatewaySpecs,
  LastMileGuarantee,
  NetworkStatusBadge,
  SpeedMatrix,
  SupportCommitment,
  TelemetryBadges,
  TierComparison,
} from "@/components/site/site-modules";

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner site-container">
          <div className="home-hero-copy">
            <NetworkStatusBadge />
            <SectionEyebrow>INDEPENDENT INTERNET &amp; CABLE TV</SectionEyebrow>
            <h1 className="display-heading">Connection belongs in the background.</h1>
            <p>So your day can take the foreground. Explore home internet and cable TV, then start with what is available at your address.</p>
            <AddressChecker />
            <TelemetryBadges items={["99.98% Network Reliability", "Symmetrical Fiber Up/Down", "Zero Data Caps"]} tone="dark" />
            <div className="hero-actions">
              <ArrowLink to="/internet">Explore internet</ArrowLink>
              <ArrowLink to="/cable-tv">Explore cable TV</ArrowLink>
            </div>
          </div>
          <figure className="home-hero-media photo-frame photo-frame--hero">
            <img src="/images/northline-living-room.webp" alt="A woman works at her laptop while her partner relaxes at home" fetchPriority="high" />
            <figcaption><span>Made for real life at home</span><span>01 — HOME</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="signal-strip" aria-label="Northline services">
        <div className="signal-strip-inner site-container">
          <span className="signal-strip-label">THE HOME CONNECTION, COVERED</span>
          <span><Wifi aria-hidden="true" /> INTERNET</span>
          <span><Cable aria-hidden="true" /> CABLE TV</span>
          <span><Headphones aria-hidden="true" /> REAL SUPPORT</span>
        </div>
      </section>

      <section className="home-services site-container">
        <div className="home-services-intro">
          <SectionEyebrow>START WITH WHAT YOU NEED</SectionEyebrow>
          <h2 className="section-heading">Two services. One clear conversation.</h2>
          <p>Tell us what a connected home looks like for you. We’ll help you understand which options can be discussed for your location.</p>
          <div className="home-service-list">
            <article className="home-service-row">
              <span className="home-service-icon"><Wifi aria-hidden="true" /></span>
              <div><h3>Home internet</h3><p>For work, learning, streaming and the everyday devices in your home.</p></div>
              <ArrowLink to="/internet">Explore</ArrowLink>
            </article>
            <article className="home-service-row">
              <span className="home-service-icon"><MonitorPlay aria-hidden="true" /></span>
              <div><h3>Cable television</h3><p>Ask what channels and viewing choices are currently available nearby.</p></div>
              <ArrowLink to="/cable-tv">Explore</ArrowLink>
            </article>
          </div>
        </div>
        <figure className="home-service-photo photo-frame">
          <img src="/images/northline-internet.webp" alt="A home internet router placed in a bright, lived-in room" loading="lazy" />
          <figcaption><span>01 / EVERYDAY INTERNET</span><span>Room for all your routines</span></figcaption>
        </figure>
      </section>

      <section className="home-install-story">
        <div className="home-install-inner site-container">
          <figure className="story-photo photo-frame">
            <img src="/images/northline-installation.webp" alt="A technician checking a home's exterior connection point" loading="lazy" />
            <figcaption><span>02 / THE LAST MILE</span><span>Details begin at your address</span></figcaption>
          </figure>
          <div className="story-copy">
            <SectionEyebrow>START WITH YOUR ADDRESS</SectionEyebrow>
            <h2 className="section-heading">A good connection starts before installation.</h2>
            <p>Availability, equipment and setup can differ from one home to another. We’ll listen first, then walk through the details that apply to your location.</p>
            <ArrowLink to="/about">How we work</ArrowLink>
          </div>
        </div>
      </section>

      <TierComparison />

      <LastMileGuarantee />

      <section className="cta-band">
        <div className="cta-band-inner site-container">
          <div><SectionEyebrow>LET’S FIND YOUR FIT</SectionEyebrow><h2>Start with where you live.</h2><p>Ask about internet, cable TV or both. We’ll begin with the options for your area.</p></div>
          <Button asChild className="button-contrast" size="lg"><Link to="/contact">Talk with Northline <ArrowUpRight /></Link></Button>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  const principles = [
    { number: "01", heading: "Listen first", body: "Understand how your household uses internet and television before talking through services." },
    { number: "02", heading: "Explain clearly", body: "Keep availability, service details and next steps easy to follow." },
    { number: "03", heading: "Stay independent", body: "Focus on options for your home without implying an affiliation with another provider." },
  ];

  return (
    <>
      <section className="about-hero site-container">
        <figure className="about-hero-image photo-frame">
          <img src="/images/northline-fiber-network.webp" alt="A technician carefully tracing fiber connections inside a network cabinet" fetchPriority="high" />
          <figcaption><span>01 / BEHIND THE CONNECTION</span><span>Networks meet real homes</span></figcaption>
        </figure>
        <div className="about-hero-copy">
          <SectionEyebrow>ABOUT NORTHLINE CONNECT</SectionEyebrow>
          <span className="page-index">FIELD NOTE 02 / PEOPLE FIRST</span>
          <h1 className="display-heading">Better connected. Better understood.</h1>
          <p>{COMPANY.name} is an independent internet and cable TV provider. We help households make sense of the options that may be available where they live.</p>
          <div className="hero-actions"><Button asChild><Link to="/contact">Start a conversation <ArrowRight /></Link></Button></div>
        </div>
      </section>

      <section className="about-manifesto">
        <div className="about-manifesto-inner site-container">
          <span className="manifesto-index">02<br />/ OUR APPROACH</span>
          <div><h2>Good service starts with a person, not a package.</h2><p>Every home has its own routines, rooms and priorities. Our approach is to understand yours, check what is available at your address, and make the choices easier to compare.</p></div>
        </div>
      </section>

      <section className="about-principles site-container">
        <div className="section-intro">
          <SectionEyebrow>HOW WE SHOW UP</SectionEyebrow>
          <h2 className="section-heading">Independent by design.</h2>
          <p>Clear answers matter as much as a reliable connection. Here is what guides our conversations.</p>
        </div>
        <div className="principle-list">
          {principles.map((item) => (
            <article className="principle-row" key={item.number}>
              <span>{item.number}</span><h3>{item.heading}</h3><p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-network">
        <div className="about-network-inner site-container">
          <div className="network-copy">
            <SectionEyebrow>THE NETWORK, MADE HUMAN</SectionEyebrow>
            <h2 className="section-heading">Technical details, explained in plain language.</h2>
            <p>Connection type, equipment and installation steps can vary by location. We’ll help you understand the details that apply to your home before you decide.</p>
            <ArrowLink to="/internet">Explore home internet</ArrowLink>
          </div>
          <figure className="network-photo photo-frame">
            <img src="/images/northline-fiber.webp" alt="A network technician arranging fiber-optic cables in a service cabinet" loading="lazy" />
            <figcaption><span>03 / THE DETAILS</span><span>Clear answers, one home at a time</span></figcaption>
          </figure>
        </div>
      </section>

      <CommunityRoadmap />

      <SupportCommitment />

      <section className="about-next">
        <div className="about-next-inner site-container">
          <p>Have a question about your home?</p>
          <Button asChild className="button-contrast" size="lg"><Link to="/contact">Let’s talk <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}

export function InternetPage() {
  return (
    <>
      <section className="internet-hero site-container">
        <div className="internet-hero-copy">
          <SectionEyebrow>HOME INTERNET</SectionEyebrow>
          <span className="page-index">SIGNAL 03 / DAILY LIFE</span>
          <h1 className="display-heading">Room to work, play and find your flow.</h1>
          <TelemetryBadges items={["1,000 Mbps symmetrical", "< 10 ms latency", "Zero data caps"]} />
          <p>From the first video call to the last episode, ask about a home internet connection for the ways you use your space.</p>
          <div className="hero-actions"><Button asChild size="lg"><Link to="/contact">Check availability <ArrowRight /></Link></Button></div>
          <p className="availability-note">Service and package details depend on your location and are confirmed directly with you.</p>
        </div>
        <figure className="internet-hero-image photo-frame">
          <img src="/images/northline-home-work.webp" alt="A woman working from home at a laptop in a bright living room" fetchPriority="high" />
          <figcaption><span>01 / WORK FROM HOME</span><span>Connection in the everyday</span></figcaption>
        </figure>
      </section>

      <section className="internet-use-cases">
        <div className="internet-use-inner site-container">
          <figure className="internet-use-photo photo-frame">
            <img src="/images/northline-install-visit.webp" alt="A technician fitting a broadband terminal inside a family home" loading="lazy" />
            <figcaption><span>02 / SETUP AT HOME</span><span>Equipment depends on your address</span></figcaption>
          </figure>
          <div className="internet-use-copy">
            <SectionEyebrow>BUILT AROUND YOUR DAY</SectionEyebrow>
            <h2 className="section-heading">More than getting online.</h2>
            <p>Tell us what a useful connection looks like for your household. We can start with the places and routines that matter most.</p>
            <div className="use-case-list">
              <article className="use-case-row"><span>01</span><div><h3>Work and learn</h3><p>Make space for remote work, online classes and face-to-face calls.</p></div><House aria-hidden="true" /></article>
              <article className="use-case-row"><span>02</span><div><h3>Stream and share</h3><p>Bring films, music and shared moments online into the day.</p></div><MonitorPlay aria-hidden="true" /></article>
              <article className="use-case-row"><span>03</span><div><h3>Connect the home</h3><p>Think through the everyday devices that keep your household moving.</p></div><Wifi aria-hidden="true" /></article>
            </div>
          </div>
        </div>
      </section>

      <SpeedMatrix />

      <GatewaySpecs />

      <section className="internet-flow site-container">
        <div className="internet-flow-heading"><SectionEyebrow>BEFORE YOU CHOOSE</SectionEyebrow><h2 className="section-heading">Know what to expect at home.</h2><p>Availability and setup are confirmed for each location. Bring your questions and we’ll take them one at a time.</p></div>
        <div className="internet-flow-list">
          <article><span>01</span><h3>Check the address</h3><p>Share your area so we can discuss local availability.</p></article>
          <article><span>02</span><h3>Talk through the setup</h3><p>Ask about connection type, equipment and installation.</p></article>
          <article><span>03</span><h3>Review the options</h3><p>We’ll explain the service details that apply to your home.</p></article>
        </div>
      </section>

      <section className="enquiry-section">
        <div className="enquiry-section-inner site-container">
          <div className="enquiry-section-copy"><SectionEyebrow>AVAILABILITY ENQUIRY</SectionEyebrow><h2 className="section-heading">Start with your area.</h2><p>Share your location and what you need from home internet. We’ll prepare a message for you to send to our team.</p></div>
          <EnquiryForm compact description="Add your area and a few details about the connection you are looking for." title="Ask about internet" submitLabel="Prepare enquiry" initialMessage="I would like to ask about internet availability at my address." />
        </div>
      </section>
    </>
  );
}

export function CableTvPage() {
  return (
    <>
      <section className="tv-hero">
        <div className="tv-hero-inner site-container">
          <div className="tv-hero-copy">
            <SectionEyebrow>CABLE TV</SectionEyebrow>
            <span className="page-index">CHANNEL 04 / TOGETHER</span>
            <h1 className="display-heading">Bring the whole room into the story.</h1>
            <p>Explore cable TV options and ask about the channels and viewing choices currently available in your area.</p>
            <TelemetryBadges items={["200+ HD channels", "Cloud DVR included", "6 simultaneous streams"]} />
            <div className="hero-actions"><Button asChild size="lg"><Link to="/contact">Ask about TV service <ArrowRight /></Link></Button></div>
          </div>
          <figure className="tv-hero-image photo-frame">
            <img src="/images/northline-movie-night.webp" alt="Friends and family enjoying a movie together in a cozy living room" fetchPriority="high" />
            <figcaption><span>01 / MOVIE NIGHT</span><span>A little more room for shared stories</span></figcaption>
          </figure>
        </div>
      </section>

      <ChannelLineup />

      <section className="channel-guide">
        <div className="channel-guide-inner site-container">
          <div className="channel-guide-copy">
            <SectionEyebrow>CHANNEL INFORMATION</SectionEyebrow>
            <h2 className="section-heading">A line-up shaped by what you watch.</h2>
            <p>Channel availability varies by area. Ask for the current line-up for your address before making a decision.</p>
            <div className="channel-list">
              <div className="channel-list-item"><span>01</span><p>News &amp; current affairs</p></div>
              <div className="channel-list-item"><span>02</span><p>Entertainment &amp; series</p></div>
              <div className="channel-list-item"><span>03</span><p>Family &amp; children</p></div>
              <div className="channel-list-item"><span>04</span><p>Sports &amp; local viewing</p></div>
            </div>
          </div>
          <figure className="channel-guide-photo photo-frame">
            <img src="/images/northline-family-tv.webp" alt="A family choosing a program together in their living room" loading="lazy" />
            <figcaption><span>02 / FIND YOUR FAVOURITES</span><span>Ask about channels in your area</span></figcaption>
          </figure>
        </div>
      </section>

      <DvrBreakdown />

      <section className="tv-details site-container">
        <figure className="tv-details-photo photo-frame">
          <img src="/images/northline-tv.webp" alt="A family watching a nature program together at home" loading="lazy" />
          <figcaption><span>03 / THE VIEWING EXPERIENCE</span><span>Service details vary by location</span></figcaption>
        </figure>
        <div className="tv-details-copy">
          <SectionEyebrow>WHAT TO ASK ABOUT</SectionEyebrow>
          <h2 className="section-heading">Make the details part of the conversation.</h2>
          <div className="tv-detail-list">
            <article><span>01</span><div><h3>Current channels</h3><p>Confirm the channel line-up available for your location.</p></div></article>
            <article><span>02</span><div><h3>Viewing at home</h3><p>Discuss how cable TV service and equipment may fit your setup.</p></div></article>
            <article><span>03</span><div><h3>Internet and TV</h3><p>Ask about both services together and what may be available at your address.</p></div></article>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner site-container"><div><SectionEyebrow>CHANNELS VARY BY AREA</SectionEyebrow><h2>Ask for the current line-up.</h2><p>Our team can discuss channel availability and cable TV options for your location.</p></div><Button asChild className="button-contrast" size="lg"><Link to="/contact">Contact us <ArrowUpRight /></Link></Button></div>
      </section>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <section className="contact-page">
        <div className="contact-page-inner site-container">
          <div className="contact-copy">
            <SectionEyebrow>CONTACT NORTHLINE</SectionEyebrow>
            <span className="page-index">OPEN CHANNEL / 05</span>
            <h1 className="display-heading">Let’s get your questions connected.</h1>
            <p>Ask about internet, cable TV or service availability. Share your location and our team can help you understand the next steps.</p>
            <figure className="contact-photo photo-frame">
              <img src="/images/northline-home.webp" alt="A couple relaxing in their living room and watching a program" loading="lazy" />
              <figcaption><span>HOME IS WHERE IT CONNECTS</span><span>Start with a question</span></figcaption>
            </figure>
            <div className="contact-details">
              <div className="contact-detail"><Radio aria-hidden="true" /><div><strong>Phone</strong><span>{COMPANY.phone}</span></div></div>
              <div className="contact-detail"><ArrowUpRight aria-hidden="true" /><div><strong>Email</strong><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div></div>
              <div className="contact-detail"><House aria-hidden="true" /><div><strong>Address</strong><span>{COMPANY.address}</span></div></div>
            </div>
            <div className="contact-actions"><WhatsAppAction /></div>
          </div>
          <div className="contact-form-column">
            <span className="contact-form-index">ENQUIRIES / 01</span>
            <EnquiryForm description="Tell us where you are and what you would like to know. Your email app will prepare a draft for you to review." title="Send an enquiry" />
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-section-inner site-container">
          <div className="faq-intro">
            <SectionEyebrow>GOOD TO KNOW</SectionEyebrow>
            <h2 className="section-heading">A few common questions.</h2>
            <p>Find a starting point for internet, cable TV, availability and support.</p>
            <ArrowLink to="/internet">Explore internet</ArrowLink>
          </div>
          <FaqGroups />
        </div>
      </section>
    </>
  );
}