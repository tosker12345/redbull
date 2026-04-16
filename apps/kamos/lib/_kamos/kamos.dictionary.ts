
import { serviceDictionary } from "@akanjs/dictionary";

import type { KamosEndpoint } from "./kamos.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<KamosEndpoint>((fn) => ({}))
  .translate({});
