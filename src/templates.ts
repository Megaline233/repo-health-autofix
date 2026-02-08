import { FileTemplate, TemplateContext } from "./types";

function normalizeOwner(owner: string): string {
  const trimmed = owner.trim();
  if (!trimmed) {
    return "@your-org";
  }
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

export const fileTemplates: FileTemplate[] = [
  {
    path: "README.md",
    description: "Project overview",
    render: (context: TemplateContext) => `# ${context.repoName}

## Purpose
Describe what this repository does and who it helps.

## Getting Started
1. Install dependencies.
2. Run tests and lint checks.
3. Open a pull request for changes.

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md) for workflow and quality expectations.

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE).
`
  },
  {
    path: "LICENSE",
    description: "MIT license",
    render: (context: TemplateContext) => `MIT License

Copyright (c) ${context.year} ${context.licenseHolder}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`
  },
  {
    path: "CONTRIBUTING.md",
    description: "Contribution guide",
    render: () => `# Contributing

Thanks for contributing.

## Pull requests
1. Create a branch from \`main\`.
2. Keep changes focused and small.
3. Run tests/lint before opening the PR.
4. Explain behavior changes clearly in the PR description.

## Issues
- Use bug reports for broken behavior with reproduction steps.
- Use feature requests for scoped improvements.

## Code style
- Prefer readable, explicit code over clever shortcuts.
- Add tests for behavior changes when possible.
`
  },
  {
    path: ".github/CODEOWNERS",
    description: "Ownership and review routing",
    render: (context: TemplateContext) => `# Default owners for all files
* ${normalizeOwner(context.owner)}
`
  },
  {
    path: ".github/ISSUE_TEMPLATE/bug_report.yml",
    description: "Bug report form",
    render: () => `name: Bug report
description: Report a reproducible problem
title: "[Bug]: "
labels: ["bug"]
body:
  - type: markdown
    attributes:
      value: |
        Thank you for reporting a bug. Please provide enough detail to reproduce it.
  - type: input
    id: summary
    attributes:
      label: Summary
      placeholder: Short description of the issue
    validations:
      required: true
  - type: textarea
    id: steps
    attributes:
      label: Steps to reproduce
      placeholder: |
        1. Go to ...
        2. Run ...
        3. Observe ...
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: Expected behavior
    validations:
      required: true
  - type: textarea
    id: actual
    attributes:
      label: Actual behavior
    validations:
      required: true
  - type: textarea
    id: environment
    attributes:
      label: Environment
      placeholder: OS, runtime version, and any relevant setup
`
  },
  {
    path: ".github/ISSUE_TEMPLATE/feature_request.yml",
    description: "Feature request form",
    render: () => `name: Feature request
description: Suggest an improvement
title: "[Feature]: "
labels: ["enhancement"]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for sharing an idea. Keep the request focused and concrete.
  - type: textarea
    id: problem
    attributes:
      label: Problem statement
      placeholder: What problem are you trying to solve?
    validations:
      required: true
  - type: textarea
    id: proposal
    attributes:
      label: Proposed solution
      placeholder: What should change?
    validations:
      required: true
  - type: textarea
    id: alternatives
    attributes:
      label: Alternatives considered
      placeholder: Any workarounds or alternate approaches
`
  },
  {
    path: ".github/ISSUE_TEMPLATE/config.yml",
    description: "Issue form config",
    render: (context: TemplateContext) => `blank_issues_enabled: false
contact_links:
  - name: Security report
    url: mailto:${context.contactEmail}
    about: Report sensitive security issues privately.
`
  }
];
