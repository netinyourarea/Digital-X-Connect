import { createFileRoute } from "@tanstack/react-router";

import { TermsPage } from "@/components/site/site-legal-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms and conditions", "Review the Northline Connect website and service terms draft, including service availability and enquiry details."),
  component: TermsRoute,
});

function TermsRoute() {
  return <SiteFrame><TermsPage /></SiteFrame>;
}