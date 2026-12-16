// A reusable cold-email formula any sales team can send.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = `SUBJECT (pick one): [First name], quick idea for [Company] / Saw [trigger] at [Company] / [Pain] without [usual cost]?

Hi [First name] — saw [specific trigger: new hire, launch, post] at [Company]. Teams like yours usually lose [time/money] to [pain]; [Product] fixes that by [one concrete outcome], as it did for [similar customer: result].

Open to a 15-minute look Thursday, or prefer I send the 2-minute teardown first?

— [Your name], [Role]

FOLLOW-UP (3 days later): Floating this up, [First name] — if [pain] is not a priority this quarter, say the word and I will close the loop. If it is, the teardown shows exactly where [Company] is leaking [metric].`;

if (formula.length > 1000) {
  throw new Error(`formula is ${formula.length} characters, over the 1000-character cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), formula + "\n", "utf8");

console.log(`wrote entry.txt: ${formula.length} characters`);
