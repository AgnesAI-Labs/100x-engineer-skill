# 100x Engineer Skill

Fourteen planning and verification playbooks, plus the shared reference guides
they read, converted from the upstream `100x-engineer-skill` package (MIT,
v0.2.0) into an AGH skill bundle.

## What it contributes

- **14 skills**, one per upstream playbook, each registered from its own
  `SKILL.md` with the upstream frontmatter `name` and `description` and the
  playbook body unchanged:

  | Skill | Job |
  | --- | --- |
  | `100x` | Sizes a brief (fix, feature or build), does it, uses the result and shows proof |
  | `100x-cook` | One sentence in, works out what a finished product needs and keeps testing until a judge says ship |
  | `100x-mockup` | The fastest running mockup, ends `UNREVIEWED` |
  | `100x-solo` | The whole run in one chat: the model challenges its own work in writing |
  | `100x-judge` | Judge rounds, triage and fixes on work that already exists |
  | `100x-grind` | Judge rounds past the usual count until a fresh judge says ship |
  | `100x-overnight` | Several briefs unattended, with the clock and the watchdog armed |
  | `100x-report` | Ranks what finished and explains what the judge held back |
  | `100x-status` | Where a run is at, in at most six lines |
  | `100x-continue` | Resumes an unfinished run from its last true state |
  | `100x-wrapup` | Deadline mode: make the main path work from a clean start |
  | `100x-setup` | Chooses the models, effort and judge, and saves the answer |
  | `100x-adhd` | Short back-and-forth that shapes a loose idea into a brief |
  | `100x-bakeoff` | Blind with-and-without comparison of the suite, reported as one honest paragraph and a number |

- **Bundled `skills/100x/references/`** — all 34 upstream reference guides
  (`properties.md`, `must-not-break.md`, `finish.md`, `trust.md`, `kinds.md`,
  `voice.md`, `solo.md`, and the rest) verbatim. Every skill carries a short
  header naming the installed directory and the shared reference directory, so
  `references/<file>.md` and `100x ref <name>` both resolve without a search.

## What this bundle does not ship

The upstream package also contains a Node command line tool (`bin/`, `lib/`)
and small template files under `skills/100x/assets/` that a run copies into the
project it builds. Those are the owner's separate pinned install, not AGH
plugin surfaces: they execute code in the owner's workspace and are versioned
by the upstream release, so this package does not bundle or install them. The
playbooks already say the agent installs nothing and that the owner installs the
tool. When `100x` is not on PATH the skill says so in one line and stops instead
of substituting another command.

## Runtime boundary

Read-only Markdown only. The plugin registers skills from files that ship inside
the installed package, opens no network connection, reads no credentials or
`AGH_HOME` state, and runs nothing from the bundle. There are no tools, hooks,
projections or UI surfaces.

## Locate the installed bundle

```bash
find "${AGH_HOME:-$HOME/.agh}" -type d -path '*/100x-engineer-skill*/skills/100x/references' -print
```

## License

MIT — same as the upstream package. `LICENSE` carries the upstream text;
`NOTICE.md` records what the upstream project adapted from `pstack` (MIT,
Lauren Tan) and keeps that license text.
