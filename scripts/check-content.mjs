// Runs before every build. A page without its translation disappears from the navigation in
// that language, and a release listed in one language only leaves the two sites disagreeing.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const ROOT = "content/docs/";
const files = readdirSync(ROOT, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".mdx"));
const problems = [];

// The section ids fumadocs gives to headings.
const sections = (file) =>
  [...readFileSync(ROOT + file, "utf8").matchAll(/^#{1,6} (.+)$/gm)].map(([, title]) =>
    title
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "")
      .trim()
      .replace(/ /g, "-"),
  );

for (const file of files) {
  const pair = file.endsWith(".en.mdx")
    ? file.replace(/\.en\.mdx$/, ".mdx")
    : file.replace(/\.mdx$/, ".en.mdx");
  if (!files.includes(pair)) problems.push(`${file}: missing translation ${pair}`);

  const text = readFileSync(ROOT + file, "utf8");
  const suffix = file.endsWith(".en.mdx") ? ".en.mdx" : ".mdx";
  for (const [link, locale, path, section] of text.matchAll(
    /\]\((\/en)?\/docs\/?([^)#\s]*)(?:#([^)\s]*))?/g,
  )) {
    if (Boolean(locale) !== (suffix === ".en.mdx"))
      problems.push(`${file}: ${link.slice(2)} points to the other language`);
    const page = path.replace(/\/$/, "");
    const targets = page ? [`${page}${suffix}`, `${page}/index${suffix}`] : [`index${suffix}`];
    const target = targets.find((name) => existsSync(ROOT + name));
    if (!target) problems.push(`${file}: ${link.slice(2)} does not exist`);
    else if (section && !sections(target).includes(section))
      problems.push(`${file}: ${link.slice(2)} points to a missing section`);
  }
}

// Each release is "**Name** · day month" under a "## Month year" heading, in the same order in
// both languages. Names are translated, so releases are matched by date and the pages they link to.
const MONTHS = {
  ".mdx": "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro",
  ".en.mdx": "january february march april may june july august september october november december",
};
const releases = (suffix) => {
  const months = MONTHS[suffix].split(" ");
  const month = (name) => months.indexOf(name.toLowerCase()) + 1;
  const found = [];
  let heading = "";
  for (const line of readFileSync(`${ROOT}novidades${suffix}`, "utf8").split("\n")) {
    const section = line.match(/^## (\S+) (?:de )?(\d{4})/);
    if (section) heading = `${section[2]}-${month(section[1])}`;
    const release = line.match(/^\*\*.+\*\* · (\d+)º? (?:de )?(\S+)/);
    if (release) {
      const date = `${heading}, day ${release[1]}/${month(release[2])}`;
      if (!heading.endsWith(`-${month(release[2])}`))
        problems.push(`novidades${suffix}: "${line}" is under the wrong month`);
      found.push(date);
    } else if (found.length) {
      for (const [, path] of line.matchAll(/\]\((?:\/en)?(\/docs[^)#\s]*)/g))
        found[found.length - 1] += ` ${path}`;
    }
  }
  return found;
};
const [pt, en] = [releases(".mdx"), releases(".en.mdx")];
for (let i = 0; i < Math.max(pt.length, en.length); i++)
  if (pt[i] !== en[i])
    problems.push(`novidades: release ${i + 1} differs: ${pt[i] ?? "none"} / ${en[i] ?? "none"}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Content: ${files.length} pages ok`);
