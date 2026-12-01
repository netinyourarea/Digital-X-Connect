import { createFileRoute } from "@tanstack/react-router";

import { CableTvPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/cable-tv")({
  head: () => pageHead("Cable TV services", "Explore Northline Connect cable TV service information and ask about current channel availability in your area."),
  component: CableTvRoute,
});

function CableTvRoute() {
  return <SiteFrame><CableTvPage /></SiteFrame>;
}