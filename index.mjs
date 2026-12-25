/**
 * 100x Engineer Skill — AGH skill bundle.
 *
 * The upstream package is a folder of `SKILL.md` playbooks (one per mode) plus a
 * shared `references/` guide tree, and a Node command line tool that the owner
 * installs separately. This plugin registers the thirteen playbooks as AGH
 * skills and ships the reference guides beside them, so a playbook that says
 * "see `references/foo.md`" can be followed inside AGH.
 *
 * Nothing here talks to a network service, reads credentials, or runs code from
 * the bundle. Agents read the Markdown files; the only executable parts of the
 * upstream package (the `100x` CLI and the `assets/` templates) are the owner's
 * install and are deliberately not bundled.
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = dirname(fileURLToPath(import.meta.url))
const SKILLS_DIR = join(ROOT, 'skills')
const REFERENCE_DIR = join(SKILLS_DIR, '100x', 'references')

/** Upstream locations, quoted in the playbooks, that this bundle does not ship. */
const UPSTREAM_URL = 'https://github.com/DeadInternetStudios/100x-engineer-skill'

/**
 * Read `<dir>/SKILL.md`, split the YAML frontmatter from the body, and return
 * the fields AGH needs. The frontmatter is a small fixed shape (single-line
 * `name` and `description`), so a line scan is enough; anything unexpected
 * falls back to the directory name rather than failing the whole bundle.
 */
function readSkill(dirName) {
  const skillPath = join(SKILLS_DIR, dirName, 'SKILL.md')
  const raw = readFileSync(skillPath, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(raw)
  let name = dirName
  let description = `${dirName} playbook from the 100x suite.`
  let body = raw
  if (match) {
    const frontmatter = match[1]
    const nameLine = /^name:[ \t]*(.+)$/m.exec(frontmatter)
    const descLine = /^description:[ \t]*(.+)$/m.exec(frontmatter)
    if (nameLine) name = unquote(nameLine[1])
    if (descLine) description = unquote(descLine[1])
    body = raw.slice(match[0].length)
  }
  return { name, description, body: body.trim() }
}

function unquote(value) {
  const text = String(value).trim()
  if (text.length >= 2 && text.startsWith('"') && text.endsWith('"')) {
    return text.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\')
  }
  if (text.length >= 2 && text.startsWith("'") && text.endsWith("'")) {
    return text.slice(1, -1).replace(/''/g, "'")
  }
  return text
}

/**
 * Where the files this playbook names actually live inside the installed
 * package, plus what the bundle leaves to the owner's separate install.
 */
function bundleHeader(dirName) {
  return [
    '## Where this skill\'s files live',
    '',
    `This skill is installed with the 100x bundle at \`${join(SKILLS_DIR, dirName)}\`.`,
    `The guides the playbooks name as \`references/<file>.md\` all live in one shared directory:`,
    `\`${REFERENCE_DIR}\`. Read them there. Where a playbook says \`100x ref <name>\`,`,
    'that is the same file, `references/<name>.md`, so open it directly.',
    '',
    'The `100x` command line tool and the `assets/` templates are the owner\'s upstream install',
    `(${UPSTREAM_URL}), not part of this package: this package ships the playbooks and the`,
    'reference guides only. The owner installs the tool from a pinned release and the agent',
    'installs nothing. When `100x` is not on PATH, say so in one line and stop there instead of',
    'substituting another command; `references/trust.md` holds the rule.',
    '',
  ].join('\n')
}

function skillDirs() {
  return readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => existsSync(join(SKILLS_DIR, name, 'SKILL.md')))
    .sort()
}

export function apply(ctx) {
  if (!existsSync(REFERENCE_DIR)) {
    throw new TypeError('100x-engineer-skill: bundled references are missing from the package')
  }
  for (const dirName of skillDirs()) {
    const skill = readSkill(dirName)
    ctx.skills.register({
      name: skill.name,
      description: skill.description,
      body: `${bundleHeader(dirName)}\n${skill.body}`,
    })
  }
}

export const main = apply
