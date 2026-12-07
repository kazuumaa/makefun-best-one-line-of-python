// make.fun entry: "Best One Line of Python"
// Writes a single line of Python to /output/entry.txt. The line flattens an
// arbitrarily nested list using anonymous recursion -- no def, no name, no
// imports: a lambda that passes itself to itself so it can call itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Flatten [[1,2],[3,[4,5]],6] -> [1, 2, 3, 4, 5, 6] in one line of Python.
const oneLiner =
  "print((lambda f: f(f, [[1,2],[3,[4,5]],6]))(lambda s, x: [y for i in x for y in (s(s,i) if isinstance(i,list) else [i])]))";

// Gate: the entry must be one line, 1-199 chars, valid UTF-8, not blank.
const body = oneLiner.trimEnd();
if (body.length < 1 || body.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${body.length}`);
}
if (body.includes("\n") || body.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!body.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), oneLiner + "\n", "utf8");
