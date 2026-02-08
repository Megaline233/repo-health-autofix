#!/usr/bin/env node
import process from "node:process";
import { runRepoHealthAutofix } from "./index";

interface CliOptions {
  mode: "check" | "write";
  rootDir: string;
  owner?: string;
  repoName?: string;
  licenseHolder?: string;
  contactEmail?: string;
}

function printHelp(): void {
  const help = `repo-health-autofix

Usage:
  repo-health-autofix --check [options]
  repo-health-autofix --write [options]

Options:
  --check                 Check missing files (default mode)
  --write                 Create missing files from templates
  --root <dir>            Repository root (default: current directory)
  --owner <owner>         GitHub owner for CODEOWNERS (example: my-org or @my-org)
  --repo <name>           Repository name for README template
  --license-holder <name> License holder for MIT license
  --contact-email <mail>  Contact email for issue template config
  --help                  Show this help
`;

  process.stdout.write(help);
}

function readValue(args: string[], index: number, flag: string): string {
  const value = args[index + 1];
  if (!value || value.startsWith("--")) {
    throw new Error(`Expected value after ${flag}`);
  }
  return value;
}

function parseArgs(argv: string[]): CliOptions {
  let mode: "check" | "write" = "check";
  let rootDir = process.cwd();
  let owner: string | undefined;
  let repoName: string | undefined;
  let licenseHolder: string | undefined;
  let contactEmail: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    switch (arg) {
      case "--check":
        mode = "check";
        break;
      case "--write":
        mode = "write";
        break;
      case "--root":
        rootDir = readValue(argv, i, "--root");
        i += 1;
        break;
      case "--owner":
        owner = readValue(argv, i, "--owner");
        i += 1;
        break;
      case "--repo":
        repoName = readValue(argv, i, "--repo");
        i += 1;
        break;
      case "--license-holder":
        licenseHolder = readValue(argv, i, "--license-holder");
        i += 1;
        break;
      case "--contact-email":
        contactEmail = readValue(argv, i, "--contact-email");
        i += 1;
        break;
      case "--help":
      case "-h":
        printHelp();
        process.exit(0);
        break;
      default:
        throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return {
    mode,
    rootDir,
    owner,
    repoName,
    licenseHolder,
    contactEmail
  };
}

async function main(): Promise<void> {
  try {
    const options = parseArgs(process.argv.slice(2));
    const result = await runRepoHealthAutofix({
      rootDir: options.rootDir,
      write: options.mode === "write",
      owner: options.owner,
      repoName: options.repoName,
      licenseHolder: options.licenseHolder,
      contactEmail: options.contactEmail
    });

    process.stdout.write(`Repository: ${result.rootDir}\n`);
    process.stdout.write(`Mode: ${result.write ? "write" : "check"}\n`);

    if (result.missing.length === 0) {
      process.stdout.write("Status: all required health files already exist.\n");
      return;
    }

    process.stdout.write(`Missing files: ${result.missing.length}\n`);
    for (const filePath of result.missing) {
      process.stdout.write(`- ${filePath}\n`);
    }

    if (!result.write) {
      process.stdout.write("Run with --write to create missing files.\n");
      process.exitCode = 1;
      return;
    }

    process.stdout.write(`Created files: ${result.created.length}\n`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Error: ${message}\n`);
    process.exitCode = 1;
  }
}

void main();
