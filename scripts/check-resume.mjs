import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = new URL("../", import.meta.url);
const fixture = await mkdtemp(path.join(tmpdir(), "portfolio-resume-"));

try {
  await mkdir(path.join(fixture, "public"));
  const configFile = path.join(fixture, "next.config.mjs");
  const pdfFile = path.join(fixture, "public", "Resume.pdf");
  const pdf = await readFile(new URL("public/Resume.pdf", root));
  await writeFile(configFile, await readFile(new URL("next.config.mjs", root)));
  await writeFile(pdfFile, pdf);

  const loadConfig = async (scenario) =>
    (await import(`${pathToFileURL(configFile).href}?${scenario}`)).default;
  const original = await loadConfig("original");
  const same = await loadConfig("unchanged");
  const version = original.env.NEXT_PUBLIC_RESUME_VERSION;
  assert.match(version, /^[a-f0-9]{12}$/);
  assert.equal(same.env.NEXT_PUBLIC_RESUME_VERSION, version, "Unchanged PDF keeps a stable URL");

  // Trailing whitespace is harmless to a PDF but represents a new file version.
  await writeFile(pdfFile, Buffer.concat([pdf, Buffer.from("\n")]));
  const replacement = await loadConfig("replacement");
  assert.notEqual(replacement.env.NEXT_PUBLIC_RESUME_VERSION, version,
    "Replacing the PDF must invalidate cached link URLs automatically");

  const routes = await original.headers();
  const resumeHeaders = routes.find(route => route.source === "/Resume.pdf")?.headers;
  assert.ok(resumeHeaders?.some(header => header.key.toLowerCase() === "cache-control"
    && header.value.includes("no-store")), "Legacy and versioned PDF requests must not be stored");

  const code = ts.transpileModule(await readFile(new URL("data/portfolio.ts", root), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  function resumeLink(env) {
    const exports = {};
    vm.runInNewContext(code, {
      exports,
      process: { env },
      require: name => name === "@/data/skillLogos" ? { additionalSkills: {} } : require(name),
    });
    return exports.personalInfo.resumeLink;
  }
  for (const config of [original, replacement]) {
    assert.equal(resumeLink(config.env), `/Resume.pdf?v=${config.env.NEXT_PUBLIC_RESUME_VERSION}`,
      "The shared portfolio link must use the bundled PDF version");
  }
  assert.equal(resumeLink({}), "/Resume.pdf", "Tools without Next's build environment retain a usable link");
  console.log("Passed: résumé link changes with PDF contents, stable unchanged link, no-store headers, and shared link fallback.");
} finally {
  const tempRoot = path.resolve(tmpdir()) + path.sep;
  assert.ok(path.resolve(fixture).startsWith(tempRoot) && path.basename(fixture).startsWith("portfolio-resume-"));
  await rm(fixture, { recursive: true, force: true });
}
