
import { serve } from "@akanjs/service";

export class KamosService extends serve("kamos" as const, { serverMode: "batch" }, () => ({})) {}
