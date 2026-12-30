# Security

Once this repository is public,
[report a vulnerability privately](https://github.com/tpeek/elsewho/security/advisories/new).
Until then, or if the form is unavailable, contact the repository owner privately.
Omit sensitive data from public issues.

## What there is to protect

Elsewho has no server, accounts, cookies or run-time network requests. It keeps saved
and recently viewed people in the browser's own storage. The tests fail if a page asks
another host for anything.

## Repository controls

- Every pull request runs the checks, and high or critical npm advisories fail them.
- Dependabot proposes npm and Actions updates weekly.
- Workflow actions are pinned to commit hashes and install scripts are not run.
- CodeQL starts by itself when the repository becomes public. GitHub does not offer it,
  secret scanning, private reports or a protected `main` to private repositories on the
  free plan.

When the repository becomes public, run `npm run github:setup -- tpeek/elsewho` signed
in as an administrator, check the settings under Security, and protect `main` with the
`node`, `browser` and `scan` jobs. Visual comparisons are advisory.

## Local policy

The [preview headers](scripts/headers.ts) allow scripts, styles and workers only from
the site itself, block embedded objects and framing, and turn off unused device
permissions. The browser tests run under them. GitHub Pages cannot send headers, so they
do not apply there.
