import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About us", "Learn about Northline Connect, an independent internet and cable TV provider focused on clear guidance and household connectivity."),
  component: AboutRoute,
});

function AboutRoute() {
  return <SiteFrame><AboutPage /></SiteFrame>;
}