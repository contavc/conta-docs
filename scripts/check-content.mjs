// Runs before every build. A page without its translation disappears from the navigation in
// that language, and a release listed in one language only leaves the two sites disagreeing.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const ROOT = "content/docs/";
const files = readdirSync(ROOT, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".mdx"));
const problems = [];

for (const file of files) {
  const pair = file.endsWith(".en.mdx")
    ? file.replace(/\.en\.mdx$/, ".mdx")
    : file.replace(/\.mdx$/, ".en.mdx");
  if (!files.includes(pair)) problems.push(`${file}: missing translation ${pair}`);

  const text = readFileSync(ROOT + file, "utf8");
  const suffix = file.endsWith(".en.mdx") ? ".en.mdx" : ".mdx";
  for (const [link, locale, path] of text.matchAll(/\]\((\/en)?\/docs\/?([^)#\s]*)/g)) {
    if (Boolean(locale) !== (suffix === ".en.mdx"))
      problems.push(`${file}: ${link.slice(2)} points to the other language`);
    const page = path.replace(/\/$/, "");
    const targets = page ? [`${page}${suffix}`, `${page}/index${suffix}`] : [`index${suffix}`];
    if (!targets.some((target) => existsSync(ROOT + target)))
      problems.push(`${file}: ${link.slice(2)} does not exist`);
  }
}

// Each release is "**Name** · date" in both languages, in the same order.
const days = (file) =>
  [...readFileSync(ROOT + file, "utf8").matchAll(/^\*\*.+\*\* · (\d+)/gm)].map((match) => match[1]);
if (days("novidades.mdx").join() !== days("novidades.en.mdx").join())
  problems.push("novidades: the Portuguese and English lists do not have the same releases");

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Content: ${files.length} pages ok`);
