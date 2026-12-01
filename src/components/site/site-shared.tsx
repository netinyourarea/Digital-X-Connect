import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { COMPANY } from "@/components/site/site-data";

export function SectionEyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

export function ArrowLink({ to, children }: { to: "/about" | "/internet" | "/cable-tv" | "/contact"; children: string }) {
  return (
    <Link className="text-link" to={to}>
      <span>{children}</span><ArrowRight aria-hidden="true" />
    </Link>
  );
}

/** Every call-to-action button on the site: shows the phone number and dials it. */
export function CallButton({
  className,
  onClick,
  ...props
}: Pick<ComponentProps<typeof Button>, "size" | "variant" | "className"> & { onClick?: () => void }) {
  return (
    <Button asChild className={className} onClick={onClick} {...props}>
      <a href={COMPANY.phoneHref} aria-label={`Call ${COMPANY.name} at ${COMPANY.phone}`}>
        <Phone aria-hidden="true" /> {COMPANY.phone}
      </a>
    </Button>
  );
}
