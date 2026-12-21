# Contributing to Cra's website

Thanks for helping. This is the code for [crabrowser.app](https://crabrowser.app): the landing page, release
notes, help, roadmap, comparisons and downloads. A typo, a broken link, a help page that's out of date or a
layout that breaks on your screen are all welcome fixes.

The browser itself lives in [crabrowser/cra](https://github.com/crabrowser/cra). Bugs and ideas for the app go
there, not here.

## What fits

- **It looks like the rest of the site.** Reading pages are built from the pieces in
  `src/components/site/visual-page.tsx` (art cards, hairline cards, pill links, fold-outs), so they look like
  the landing page instead of a wall of text. Long detail goes in a fold-out. A new page reuses those pieces;
  it doesn't bring its own fills, radii or type.
- **What it says is true of Cra today.** Help, shortcuts and feature pages describe what the current release
  does. `src/content/shortcuts.ts` mirrors the app's key bindings, and `src/content/releases.ts` is the one
  list of releases that the release notes, changelog, download page and sitemap all read.
- **No counts that go stale.** Pages don't state how many tests, issues, users or contributors there are;
  those numbers are out of date the day after they're written. Release notes are the exception, since each
  is dated.
- **Nothing about accounts.** Cra has no account and no sign-in, and the copy never suggests otherwise.
- **Nothing extra leaves the visitor's browser.** The site uses one first-party analytics script and nothing
  else that tracks. A change doesn't add a third-party script, font host or embed that does.
- **Fast and static.** Every page is prerendered. Images are sized, video is muted and lazy, and motion stops
  under reduced motion.

For anything bigger than a fix (a new page, a redesign of a section), open an issue first, so we can agree on
the shape before you spend the time.

## Getting set up

    git clone https://github.com/crabrowser/cra-website.git
    cd cra-website
    pnpm install
    pnpm dev        # http://localhost:3000

You need Node 22 or newer and pnpm (`npm install -g pnpm`, the version in `package.json`). No keys or
accounts are needed: every variable in `.env.example` is optional, and the site builds and runs without
them. [README.md](README.md) has the layout.

## Taking an issue

Comment `/take` on an open issue to have it assigned to you, so everyone, the maintainer included, can see
you're on it and leaves it to you. Comment `/drop` if you stop, so someone else can take it. An issue that
already has someone assigned is theirs: pick another, or ask on it whether they're still working on it.
Issues labelled
[`good first issue`](https://github.com/crabrowser/cra-website/issues?q=is%3Aopen+label%3A%22good+first+issue%22+no%3Aassignee)
are a good place to start.

## Sending a change

1. Fork, branch from `main`, keep the change to one thing.
2. Match the code around you: naming, comments and structure. Comments say *why*, not what.
3. Run `pnpm lint`, `pnpm test` and `pnpm build`. CI runs the same three on your pull request, and `main`
   only takes a change that passes them. A fix for a bug a test could have caught comes with that test
   (`*.test.ts` next to the code, run by `node --test`).
4. Say in the pull request how you checked it, with a screenshot of anything visible, on a phone-sized
   window as well as a wide one.
5. Link the issue as "For #123".
6. Sign the [CLA](CLA.md) once: the bot asks on your first pull request. Post its sentence alone in a
   comment of its own; a comment with anything else in it doesn't count. It's the same agreement as the Cra
   app's, but each repository keeps its own signatures, so you sign here too.

The maintainer deploys the site. A pull request from a fork gets a preview deployment once the maintainer has
looked at it.

## Conduct and governance

Everyone in Cra's spaces follows the [Code of Conduct](CODE_OF_CONDUCT.md).
[GOVERNANCE.md](GOVERNANCE.md) says who decides what, and how.

## Security

Please don't open public issues for vulnerabilities. See [SECURITY.md](SECURITY.md).

## Licence

The code is published under the [MIT licence](LICENSE); README.md says what it doesn't cover. Before your
first pull request lands, you sign the [Contributor License Agreement](CLA.md): a bot asks on the pull
request, and you sign by commenting the sentence it gives. It transfers the copyright in your contribution to
Cra's owner, so all of Cra has one owner, and licenses it back to you so you can keep using your own work
however you like. You sign once, and it covers everything you've sent, before and after.
