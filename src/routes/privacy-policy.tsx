import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPolicyPage } from "@/components/site/site-legal-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("Privacy policy", "Read the Northline Connect privacy policy draft, including enquiry handling and visitor analytics information."),
  component: PrivacyPolicyRoute,
});

function PrivacyPolicyRoute() {
  return <SiteFrame><PrivacyPolicyPage /></SiteFrame>;
}