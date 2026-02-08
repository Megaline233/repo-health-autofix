import path from "node:path";
import { mkdir, writeFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import { fileTemplates } from "./templates";
import { RunOptions, RunResult, TemplateContext } from "./types";

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function inferRepoName(rootDir: string): string {
  const base = path.basename(rootDir);
  return base || "my-repository";
}

function buildContext(options: RunOptions): TemplateContext {
  const repoName = options.repoName?.trim() || inferRepoName(options.rootDir);
  const owner = options.owner?.trim() || "your-org";
  const licenseHolder = options.licenseHolder?.trim() || owner;
  const contactEmail = options.contactEmail?.trim() || "maintainers@example.com";
  const year = new Date().getFullYear();

  return {
    repoName,
    owner,
    licenseHolder,
    contactEmail,
    year
  };
}

export async function runRepoHealthAutofix(options: RunOptions): Promise<RunResult> {
  const rootDir = path.resolve(options.rootDir);
  const context = buildContext({ ...options, rootDir });

  const missing: string[] = [];
  const created: string[] = [];
  const alreadyPresent: string[] = [];

  for (const template of fileTemplates) {
    const targetPath = path.join(rootDir, template.path);
    const exists = await fileExists(targetPath);

    if (exists) {
      alreadyPresent.push(template.path);
      continue;
    }

    missing.push(template.path);

    if (!options.write) {
      continue;
    }

    await mkdir(path.dirname(targetPath), { recursive: true });
    await writeFile(targetPath, template.render(context), "utf8");
    created.push(template.path);
  }

  return {
    rootDir,
    write: options.write,
    missing,
    created,
    alreadyPresent
  };
}

export type { RunOptions, RunResult } from "./types";
