"use client";

import { useEffect, useState } from "react";
import { PulseMark } from "@/components/ui/PulseMark";

/**
 * First-visit loading screen. CSS fades it out on its own, so it can never trap a visitor if
 * scripts fail. It is removed afterwards so later page changes start without the intro delay.
 */
export function Splash() {
  const [mounted, setMounted] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(false), 3500);
    return () => clearTimeout(timer);
  }, []);
  return mounted ? (
    <div className="splash" aria-hidden="true">
      <PulseMark />
    </div>
  ) : null;
}
