import { createFileRoute } from "@tanstack/react-router";

import { InternetPage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/internet")({
  head: () => pageHead("Internet services", "Explore home internet options for work, learning and streaming, and ask Digitalx Connects about availability by location."),
  component: InternetRoute,
});

function InternetRoute() {
  return <SiteFrame><InternetPage /></SiteFrame>;
}