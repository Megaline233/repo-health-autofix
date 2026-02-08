export interface TemplateContext {
  repoName: string;
  owner: string;
  licenseHolder: string;
  contactEmail: string;
  year: number;
}

export interface FileTemplate {
  path: string;
  description: string;
  render: (context: TemplateContext) => string;
}

export interface RunOptions {
  rootDir: string;
  write: boolean;
  repoName?: string;
  owner?: string;
  licenseHolder?: string;
  contactEmail?: string;
}

export interface RunResult {
  rootDir: string;
  write: boolean;
  missing: string[];
  created: string[];
  alreadyPresent: string[];
}
