import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Contact Digitalx Connects to ask about internet, cable TV or service availability at your address."),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteFrame><ContactPage /></SiteFrame>;
}