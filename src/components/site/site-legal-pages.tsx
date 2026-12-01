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
        <section><h2>Information you provide</h2><p>If you prepare an enquiry, the form asks for your name, email address, town or postal code, an optional phone number and a message. The form checks these details in your browser. When you choose to open an email draft, your email app prepares the message; this website does not send it or store it. Information is shared with Northline Connect only if you choose to send the email.</p></section>
        <section><h2>How enquiry information is used</h2><p>Information you send to us may be used to respond to your question, discuss service availability and follow up about the services you requested. Add details here about any other uses, systems or retention periods that apply to your business: [Describe your practices].</p></section>
        <section><h2>Sharing and service providers</h2><p>When you choose to send an enquiry email, your email provider processes the message and delivers it to the contact address listed on this site. Add any providers that receive information for your business here: [List applicable providers].</p></section>
        <section><h2>Retention, security and your choices</h2><p>Set out how long your business keeps enquiries and how you protect them: [Add retention and security details]. Where applicable, you may ask to access, correct or delete information you have sent by contacting us using the details below.</p></section>
        <section><h2>Contact</h2><p>For questions about this policy or information you have sent, contact {COMPANY.name} at <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or {COMPANY.phone}. Replace these placeholders with current business contact details before publication.</p><p>Privacy requirements differ by location. Check this policy with someone familiar with the rules where your visitors and customers are located.</p></section>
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
        <p>Terms for using the Northline Connect website and requesting service information.</p>
        <p className="legal-updated">Effective date: [Add date]</p>
        <p className="legal-draft-note">Editable draft: have these terms reviewed and complete all business-specific details before publishing.</p>
      </header>
      <div className="legal-content">
        <section><h2>Using this website</h2><p>You may use this website to learn about Northline Connect and ask questions about internet or cable TV services. Please provide accurate information when preparing an enquiry and do not misuse the site or interfere with its operation.</p></section>
        <section><h2>Service availability</h2><p>Services, equipment, channel line-ups and connection options may vary by location. Information on this website is general and does not confirm that a service is available at a particular address. Availability and service details must be confirmed with Northline Connect.</p></section>
        <section><h2>Service agreements and charges</h2><p>This website does not state prices, speeds, packages, installation charges or service guarantees. Any applicable service details, charges and terms should be provided to you separately before you agree to a service. Add your applicable service agreement terms here: [Add business terms].</p></section>
        <section><h2>Enquiries and communications</h2><p>Submitting the enquiry form prepares an email draft on your device. It does not send a message automatically or create a service agreement. You choose whether to send the email using your own email app.</p></section>
        <section><h2>Third-party services and content</h2><p>Some services or content may be provided by third parties and can be subject to their separate terms. Northline Connect does not claim an affiliation with any third-party provider through this website. Confirm the applicable details before using a third-party service.</p></section>
        <section><h2>Website information</h2><p>We aim to keep website information clear and current, but details may change. Contact us to confirm current service availability and channel information. Add any business-specific limitations and governing-law terms here: [Complete after review].</p></section>
        <section><h2>Contact</h2><p>Questions about these terms can be sent to <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or {COMPANY.phone}. See the <Link to="/privacy-policy">Privacy Policy</Link> for information about website enquiries and visitor analytics.</p></section>
      </div>
    </article>
  );
}