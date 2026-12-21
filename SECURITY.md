# Security

## Reporting a vulnerability

Please report security problems privately through
[GitHub's private vulnerability reporting](https://github.com/crabrowser/cra-website/security/advisories/new),
not in a public issue. Include the page or endpoint and the steps that show the problem.

Cra is made by one person, so there is no guaranteed turnaround, but reports are read within a few
days. The site deploys as soon as a fix is on `main`. Reporters are credited unless they'd rather not be.

A problem in the browser itself goes to [the app's security policy](https://github.com/crabrowser/cra/security/policy).

## Scope

In scope: anything served from crabrowser.app, for example

- the endpoints under `/api` that the Cra app reports to (the daily check-in, opt-in usage stats and
  crash reports) and the Discord interactions endpoint
- the first-party analytics proxy (`/phantom.js`, `/api/collect`)
- the download links and anything else that tells people what to install
- the security headers in `next.config.ts`, redirects, and content a visitor can inject into a page

Out of scope: denial of service and volume tests, findings that need a compromised browser or device,
and reports from automated scanners without a way to reproduce them.
