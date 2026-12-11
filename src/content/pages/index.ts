import type { PageRecord } from "../types";
import { aboutPages } from "./about";
import { approachPages } from "./approach";
import { homePages } from "./home";
import { insightPages } from "./insights";
import { responsibilityPages } from "./responsibility";
import { strategyPages } from "./strategies";
import { supportPages } from "./support";

export const pages: PageRecord[] = [
  ...homePages,
  ...aboutPages,
  ...approachPages,
  ...strategyPages,
  ...insightPages,
  ...responsibilityPages,
  ...supportPages,
];
