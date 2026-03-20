#!/usr/bin/env node

// src/index.ts
import { Command as Command4 } from "commander";

// src/commands/add.ts
import { Command } from "commander";
import {
  writeFileSync as writeFileSync2,
  existsSync as existsSync2,
  mkdirSync as mkdirSync2
} from "fs";
import { resolve as resolve3, join } from "path";

// src/utils/hash.ts
import { createHash } from "crypto";
function normalizeContent(content) {
  let normalized = content.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/'([^']*)'/g, '"$1"').replace(/`[^`]*`/g, "``").replace(/\s+/g, " ");
  normalized = normalized.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]").replace(/,\s*\)/g, ")").replace(/\[\s*/g, "[").replace(/\s*\]/g, "]").replace(/\(\s*/g, "(").replace(/\s+\)/g, ")").replace(/{\s*/g, "{").replace(/\s*}/g, "}").replace(/{\s+}/g, "{}").replace(/\[\s+\]/g, "[]").replace(/\(\s+\)/g, "()").replace(/,\s*/g, ",").replace(/:\s*/g, ":");
  const statements = normalized.split(";").map((s) => s.trim()).filter((s) => s.length > 0);
  const importStatements = statements.filter((s) => s.startsWith("import"));
  const otherStatements = statements.filter((s) => !s.startsWith("import"));
  importStatements.sort((a, b) => a.localeCompare(b));
  return [...importStatements, ...otherStatements].join("; ") + ";";
}
function computeNormalizedHash(content) {
  const normalized = normalizeContent(content);
  return "sha256-normalized:" + createHash("sha256").update(normalized).digest("hex");
}

// src/utils/manifest.ts
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
var FORGE_DIR = ".forge";
var MANIFEST_FILE = "manifest.json";
function getManifestPath(projectRoot) {
  return resolve(projectRoot, FORGE_DIR, MANIFEST_FILE);
}
function readManifest(projectRoot) {
  const manifestPath = getManifestPath(projectRoot);
  if (!existsSync(manifestPath)) {
    return null;
  }
  try {
    const content = readFileSync(manifestPath, "utf-8");
    return JSON.parse(content);
  } catch {
    return null;
  }
}
function writeManifest(manifest, projectRoot) {
  const manifestPath = getManifestPath(projectRoot);
  const dir = dirname(manifestPath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf-8");
}

// src/utils/template.ts
import Handlebars from "handlebars";
import { readFileSync as readFileSync2 } from "fs";
import { resolve as resolve2, dirname as dirname2 } from "path";
import { fileURLToPath } from "url";
var __filename = fileURLToPath(import.meta.url);
var __dirname = dirname2(__filename);
var templatesDir = resolve2(__dirname, "../../templates");
function renderTemplate(templateName, context) {
  const templatePath = resolve2(templatesDir, templateName);
  const templateSource = readFileSync2(templatePath, "utf-8");
  const template = Handlebars.compile(templateSource);
  return template(context);
}

// src/commands/add.ts
var ENGINE_VERSION = "0.1.0";
var BLUEPRINT_SCHEMA_VERSION = "1.0.0";
var addCommand = new Command("add").argument("<component>", "Component name (e.g. button)").option("--force", "Overwrite existing blueprint (skin is NEVER overwritten)").option(
  "--dir <path>",
  "Output directory relative to project root",
  "src/components/ui"
).description("Add a component blueprint + skin to your project").action(async (component, options) => {
  const projectRoot = process.cwd();
  const componentDir = resolve3(projectRoot, options.dir, component);
  const blueprintPath = join(componentDir, `${component}.blueprint.ts`);
  const skinPath = join(componentDir, `${component}.skin.ts`);
  if (!isSupportedComponent(component)) {
    console.error(`\u2717 Unknown component: "${component}"`);
    console.error(`  Supported: button`);
    process.exit(1);
  }
  if (existsSync2(blueprintPath) && !options.force) {
    console.error(`\u2717 ${component}.blueprint.ts already exists`);
    console.error("");
    console.error(`  To overwrite blueprint (skin will NOT be touched):`);
    console.error(`    forge add ${component} --force`);
    process.exit(1);
  }
  const ctx = {
    engineVersion: ENGINE_VERSION,
    blueprintSchemaVersion: BLUEPRINT_SCHEMA_VERSION
  };
  const blueprintContent = renderTemplate(`${component}.blueprint.ts.hbs`, ctx);
  const skinContent = renderTemplate(`${component}.skin.ts.hbs`, ctx);
  mkdirSync2(componentDir, { recursive: true });
  writeFileSync2(blueprintPath, blueprintContent, "utf-8");
  console.log(`  \u2713 ${options.dir}/${component}/${component}.blueprint.ts`);
  if (!existsSync2(skinPath)) {
    writeFileSync2(skinPath, skinContent, "utf-8");
    console.log(`  \u2713 ${options.dir}/${component}/${component}.skin.ts`);
  } else {
    console.log(`  ~ ${options.dir}/${component}/${component}.skin.ts (kept \u2014 user-owned)`);
  }
  const existingManifest = readManifest(projectRoot);
  const manifest = existingManifest ?? {
    "forge-spec": "1.0",
    components: {}
  };
  const blueprintHash = computeNormalizedHash(blueprintContent);
  const entry = {
    "engine-version": ENGINE_VERSION,
    "blueprint-schema-version": BLUEPRINT_SCHEMA_VERSION,
    "blueprint-hash": blueprintHash,
    "blueprint-modified": false,
    "synced-at": (/* @__PURE__ */ new Date()).toISOString(),
    "sync-model": "normalized-text-v0.1",
    "output-dir": options.dir
  };
  manifest.components[component] = entry;
  writeManifest(manifest, projectRoot);
  console.log(`  \u2713 .forge/manifest.json`);
  console.log("");
  console.log(`\u2713 forge add ${component} complete`);
  console.log("");
  console.log("  Next steps:");
  console.log(`    Import ButtonComponent in your module/component`);
  console.log(`    Run: forge diff ${component}   \u2014 check for upstream changes`);
});
function isSupportedComponent(name) {
  return ["button"].includes(name);
}

// src/commands/diff.ts
import { Command as Command2 } from "commander";
import { readFileSync as readFileSync3, existsSync as existsSync3 } from "fs";
import { resolve as resolve4 } from "path";
import { createTwoFilesPatch } from "diff";
var diffCommand = new Command2("diff").argument("<component>", "Component name (e.g. button)").option("--no-color", "Disable colored output").description("Show upstream changes since last sync (read-only, no files changed)").action(async (component, _options) => {
  const projectRoot = process.cwd();
  const manifest = readManifest(projectRoot);
  if (!manifest?.components[component]) {
    console.error(`\u2717 "${component}" not found in manifest`);
    console.error(`  Run: forge add ${component}`);
    process.exit(1);
  }
  const entry = manifest.components[component];
  const blueprintPath = resolve4(
    projectRoot,
    entry["output-dir"],
    component,
    `${component}.blueprint.ts`
  );
  if (!existsSync3(blueprintPath)) {
    console.error(`\u2717 Blueprint file not found: ${blueprintPath}`);
    console.error(`  Run: forge add ${component}`);
    process.exit(1);
  }
  const currentContent = readFileSync3(blueprintPath, "utf-8");
  const currentHash = computeNormalizedHash(currentContent);
  const manifestHash = entry["blueprint-hash"];
  const isLocalModified = currentHash !== manifestHash;
  const upstreamContent = renderTemplate(`${component}.blueprint.ts.hbs`, {
    engineVersion: entry["engine-version"],
    blueprintSchemaVersion: entry["blueprint-schema-version"]
  });
  const upstreamHash = computeNormalizedHash(upstreamContent);
  const hasUpstream = upstreamHash !== manifestHash;
  const safeToSync = !isLocalModified && hasUpstream;
  console.log("");
  console.log(`${component} blueprint:`);
  console.log(
    `  local status:    ${isLocalModified ? "\u26A0 modified (local changes detected)" : "\u2713 clean (unmodified)"}`
  );
  console.log(
    `  upstream status: ${hasUpstream ? `updates available (engine: ${entry["engine-version"]} \u2192 check changelog)` : "\u2713 up to date"}`
  );
  console.log(
    `  safe to sync:    ${safeToSync ? "yes \u2014 run: forge sync " + component : isLocalModified ? "no \u2014 run: forge sync " + component + " --interactive" : "nothing to sync"}`
  );
  if (hasUpstream) {
    console.log("");
    console.log("--- upstream changes ---");
    const patch = createTwoFilesPatch(
      `${component}.blueprint.ts (current)`,
      `${component}.blueprint.ts (upstream)`,
      currentContent,
      upstreamContent,
      "",
      "",
      { context: 3 }
    );
    const lines = patch.split("\n").slice(0, 50);
    console.log(lines.join("\n"));
    if (patch.split("\n").length > 50) {
      console.log("  ... (truncated, use forge sync --interactive for full diff)");
    }
  }
  console.log("");
  console.log(`${component} skin:`);
  console.log(`  (no upstream \u2014 user-owned, never synced)`);
  console.log("");
});

// src/commands/sync.ts
import { Command as Command3 } from "commander";
import { writeFileSync as writeFileSync3, existsSync as existsSync4, readFileSync as readFileSync4 } from "fs";
import { resolve as resolve5 } from "path";
var syncCommand = new Command3("sync").argument("<component>", "Component name (e.g. button)").option("--interactive", "Interactive 3-way merge (not yet implemented)").option("--dry-run", "Show what would be synced without making changes").description("Sync blueprint with latest upstream version").action(async (component, options) => {
  const projectRoot = process.cwd();
  if (options.interactive) {
    console.error("\u2717 --interactive is not yet implemented in Sprint 1");
    console.error("");
    console.error("  Coming in Sprint 2: 3-way merge TUI for resolving conflicts");
    process.exit(1);
  }
  const manifest = readManifest(projectRoot);
  if (!manifest?.components[component]) {
    console.error(`\u2717 "${component}" not found in manifest`);
    console.error(`  Run: forge add ${component}`);
    process.exit(1);
  }
  const entry = manifest.components[component];
  const blueprintPath = resolve5(
    projectRoot,
    entry["output-dir"],
    component,
    `${component}.blueprint.ts`
  );
  if (!existsSync4(blueprintPath)) {
    console.error(`\u2717 Blueprint file not found: ${blueprintPath}`);
    console.error(`  Run: forge add ${component}`);
    process.exit(1);
  }
  const currentContent = readFileSync4(blueprintPath, "utf-8");
  const currentHash = computeNormalizedHash(currentContent);
  const manifestHash = entry["blueprint-hash"];
  if (currentHash !== manifestHash) {
    console.error("\u2717 Cannot auto-sync: blueprint has local modifications");
    console.error("");
    console.error(`  Local changes detected in: ${component}.blueprint.ts`);
    console.error("");
    console.error("  Options:");
    console.error(`    forge sync ${component} --interactive    (coming in Sprint 2)`);
    console.error(`    forge diff ${component}                  See what changed upstream`);
    console.error(`    forge add ${component} --force           Overwrite (loses your changes)`);
    console.error("");
    console.error('  Tip: Run "forge diff" first to understand the changes.');
    process.exit(1);
  }
  const upstreamContent = renderTemplate(`${component}.blueprint.ts.hbs`, {
    engineVersion: entry["engine-version"],
    blueprintSchemaVersion: entry["blueprint-schema-version"]
  });
  const upstreamHash = computeNormalizedHash(upstreamContent);
  if (upstreamHash === manifestHash) {
    console.log(`\u2713 ${component} blueprint already up to date`);
    console.log("");
    console.log("  Nothing to sync.");
    return;
  }
  if (options.dryRun) {
    console.log(`[dry-run] Would sync ${component} blueprint`);
    console.log(`[dry-run] Blueprint: ${entry["output-dir"]}/${component}/${component}.blueprint.ts`);
    console.log("[dry-run] Skin: (not touched - user-owned)");
    return;
  }
  writeFileSync3(blueprintPath, upstreamContent, "utf-8");
  const newHash = computeNormalizedHash(upstreamContent);
  entry["blueprint-hash"] = newHash;
  entry["synced-at"] = (/* @__PURE__ */ new Date()).toISOString();
  writeManifest(manifest, projectRoot);
  console.log(`\u2713 ${component} blueprint synced successfully`);
  console.log("");
  console.log("  Updates applied:");
  console.log("    blueprint: updated");
  console.log("    skin:      unchanged (user-owned)");
  console.log("");
  console.log(`  Run: forge diff ${component}   \u2014 check for more upstream changes`);
});

// src/index.ts
var program = new Command4();
program.name("forge").description("Forge CLI").version("0.1.0");
program.addCommand(addCommand);
program.addCommand(diffCommand);
program.addCommand(syncCommand);
program.parse();
