import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { COMPANY } from "@/components/site/site-data";

const MIN_DELAY_MS = 10000;
const MAX_DELAY_MS = 15000;

/** Support call popup: opens 10-15 seconds after every page load or refresh. */
export function CallPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
    const timer = window.setTimeout(() => setOpen(true), delay);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="call-popup">
        <span className="call-popup-icon" aria-hidden="true"><Phone /></span>
        <DialogTitle className="call-popup-title">Internet or Cable Not Working?</DialogTitle>
        <DialogDescription className="call-popup-text">
          Get instant help for slow internet, outages, setup issues, or cable problems.
        </DialogDescription>
        <a className="call-popup-number" href={COMPANY.phoneHref}>{COMPANY.phone}</a>
        <Button asChild className="call-popup-cta" size="lg">
          <a href={COMPANY.phoneHref} aria-label={`Call support now at ${COMPANY.phone}`}>
            <Phone aria-hidden="true" /> CALL SUPPORT NOW
          </a>
        </Button>
        <p className="call-popup-trust">Quick assistance • No forms • Talk to a real agent</p>
      </DialogContent>
    </Dialog>
  );
}
