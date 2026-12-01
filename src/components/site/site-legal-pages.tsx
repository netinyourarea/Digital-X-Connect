import { Link } from "@tanstack/react-router";

import { COMPANY } from "@/components/site/site-data";
import { SectionEyebrow } from "@/components/site/site-shared";

export function PrivacyPolicyPage() {
  return (
    <article className="legal-page site-container">
      <header className="legal-heading">
        <SectionEyebrow>INFORMATION &amp; PRIVACY</SectionEyebrow>
        <h1 className="display-heading">Privacy policy</h1>
        <p>How Northline Connect handles information shared through this website.</p>
        <p className="legal-updated">Last updated: [Add date]</p>
        <p className="legal-draft-note">Editable draft: review this policy against your actual business practices and contact details before publishing.</p>
      </header>
      <div className="legal-content">
        <section><h2>Information you provide</h2><p>This website does not collect information through forms. If you call us, we may ask for your name, address and the services you are interested in so we can answer your questions. Add details of how call information is recorded and used: [Describe your practices].</p></section>
        <section><h2>How call information is used</h2><p>Information you give us on a call may be used to respond to your question, discuss service availability and follow up about the services you requested. Add details here about any other uses, systems or retention periods that apply to your business: [Describe your practices].</p></section>
        <section><h2>Sharing and service providers</h2><p>Add any providers that receive information for your business here: [List applicable providers].</p></section>
        <section><h2>Retention, security and your choices</h2><p>Set out how long your business keeps customer records and how you protect them: [Add retention and security details]. Where applicable, you may ask to access, correct or delete information you have given us by contacting us using the details below.</p></section>
        <section><h2>Contact</h2><p>For questions about this policy or information you have given us, call {COMPANY.name} on <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.</p><p>Privacy requirements differ by location. Check this policy with someone familiar with the rules where your visitors and customers are located.</p></section>
      </div>
    </article>
  );
}

export function TermsPage() {
  return (
    <article className="legal-page site-container">
      <header className="legal-heading">
        <SectionEyebrow>SERVICE INFORMATION</SectionEyebrow>
        <h1 className="display-heading">Terms &amp; conditions</h1>
        <p>Terms for using the Northline Connect website and asking about service.</p>
        <p className="legal-updated">Effective date: [Add date]</p>
        <p className="legal-draft-note">Editable draft: have these terms reviewed and complete all business-specific details before publishing.</p>
      </header>
      <div className="legal-content">
        <section><h2>Using this website</h2><p>You may use this website to learn about Northline Connect and call us with questions about internet or cable TV services. Please provide accurate information when you call and do not misuse the site or interfere with its operation.</p></section>
        <section><h2>Service availability</h2><p>Services, equipment, channel line-ups and connection options may vary by location. Information on this website is general and does not confirm that a service is available at a particular address. Availability and service details must be confirmed with Northline Connect.</p></section>
        <section><h2>Service agreements and charges</h2><p>This website does not state prices, speeds, packages, installation charges or service guarantees. Any applicable service details, charges and terms should be provided to you separately before you agree to a service. Add your applicable service agreement terms here: [Add business terms].</p></section>
        <section><h2>Calls and communications</h2><p>Calling us does not create a service agreement. Service details and terms are confirmed with you before you agree to a service.</p></section>
        <section><h2>Third-party services and content</h2><p>Some services or content may be provided by third parties and can be subject to their separate terms. Northline Connect does not claim an affiliation with any third-party provider through this website. Confirm the applicable details before using a third-party service.</p></section>
        <section><h2>Website information</h2><p>We aim to keep website information clear and current, but details may change. Contact us to confirm current service availability and channel information. Add any business-specific limitations and governing-law terms here: [Complete after review].</p></section>
        <section><h2>Contact</h2><p>Questions about these terms can be directed to us on <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>. See the <Link to="/privacy-policy">Privacy Policy</Link> for information about how we handle information you share.</p></section>
      </div>
    </article>
  );
}