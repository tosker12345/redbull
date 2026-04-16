
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class KamosInternal extends internal(srv.kamos, () => ({})) {}

export class KamosEndpoint extends endpoint(srv.kamos, () => ({})) {}
  