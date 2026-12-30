# Security

[Report a vulnerability privately](https://github.com/tpeek/elsewho/security/advisories/new).
Omit sensitive data from public issues.

## What there is to protect

Elsewho has no server, accounts, cookies or run-time network requests. It keeps saved
and recently viewed people in the browser's own storage. The tests fail if a page asks
another host for anything.

## Repository controls

- Every pull request runs the checks, and high or critical npm advisories fail them.
- Dependabot proposes npm and Actions updates weekly.
- Workflow actions are pinned to commit hashes and install scripts are not run.
- CodeQL scans the code and the workflows on every pull request, on `main` and weekly.
- Secret scanning is on, and a push that contains a known kind of key is refused.
- `main` accepts only pull requests whose `node`, `browser` and `scan` jobs passed, and
  cannot be force-pushed or deleted. Visual comparisons are advisory. An administrator
  can still override this.

For a copy of this repository, `npm run github:setup -- owner/name` turns on scanning,
alerts and private reports. It needs an administrator, and a public repository or a paid
plan. Protect `main` by hand.

## Local policy

The [preview headers](scripts/headers.ts) allow scripts, styles and workers only from
the site itself, block embedded objects and framing, and turn off unused device
permissions. The browser tests run under them. GitHub Pages cannot send headers, so they
do not apply there.
