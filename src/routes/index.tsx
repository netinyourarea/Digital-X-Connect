import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/site-pages";
import { SiteFrame } from "@/components/site/site-shell";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Independent internet and cable TV for modern homes. Explore Digitalx Connects services and ask about availability in your area.",
    ),
  component: Index,
});

function Index() {
  return <SiteFrame><HomePage /></SiteFrame>;
}
