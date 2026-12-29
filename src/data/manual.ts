import { startDocs } from "./manual/start";
import { forgeDocs } from "./manual/forge";
import { worldDocs } from "./manual/world";
import { referenceDocs } from "./manual/reference";
import type { DocSeed } from "./types";

export const manual: DocSeed[] = [...startDocs, ...forgeDocs, ...worldDocs, ...referenceDocs];
