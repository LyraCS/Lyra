import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

registerHooks({
  load(url, context, nextLoad) {
    if (/\.(webp|png|jpe?g|svg)$/i.test(url)) {
      return { format: "module", source: `export default ${JSON.stringify(url)};`, shortCircuit: true };
    }
    return nextLoad(url, context);
  }
});

const {
  generateWavyPolygon,
  calculateTargetRadius,
  buildRevealKeyframes,
  buildCloseKeyframes
} = await import("../src/utils/wavyClip.js");
const {
  PROFILE,
  MENU_OPTIONS,
  PROJECTS,
  SKILL_TABS,
  SKILL_GROUPS,
  ABOUT,
  ABOUT_ENTRIES,
  CONTACT
} = await import("../src/data/content.js");

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// 1. Verify wavyClip polygon math
const zeroPoly = generateWavyPolygon(100, 200, 0);
assert.ok(zeroPoly.startsWith("polygon("), "zero radius should return polygon()");
assert.equal(zeroPoly.split(",").length, 72, "polygon should contain 72 points");

const openPoly = generateWavyPolygon(100, 200, 300);
assert.equal(openPoly.split(",").length, 72, "expanded polygon should contain 72 points");

const radius = calculateTargetRadius({ x: 720, y: 450 }, 1440, 900);
assert.ok(radius > 1000, "target radius should cover viewport diagonal");

assert.equal(buildRevealKeyframes({ x: 500, y: 400 }, 1440, 900).length, 4);
assert.equal(buildCloseKeyframes({ x: 1300, y: 840 }, 1440, 900).length, 4);

// 2. Verify real content structure and privacy rules (no phone/street/grades/placeholders)
assert.equal(PROFILE.name, "Gemilang Romadhona Putra");
assert.ok(typeof PROFILE.shortName === "string" && PROFILE.shortName.length > 0);
assert.equal(PROFILE.role, "Data Engineer | Database & Web Developer");
assert.equal(MENU_OPTIONS.length, 4);
assert.equal(PROJECTS.length, 5);
assert.equal(ABOUT_ENTRIES.length, 6);
assert.ok(ABOUT.paragraphs.length >= 2);
assert.equal(CONTACT.items.length, 3);

const contentRaw = fs.readFileSync(path.join(rootDir, "src/data/content.js"), "utf8");
const contentLower = contentRaw.toLowerCase();
const decodedForbidden = [
  "eW91ciBuYW1l",
  "eW91ciByb2xl",
  "eW91ciBsb2NhdGlvbg==",
  "ZXhhbXBsZS5jb20=",
  "c2hvcnQgcGxhY2Vob2xkZXI=",
  "aXBr",
  "Z3Bh",
  "a2VkYXVuZw==",
  "c2F3YW5nYW4=",
  "c3RldmUgam9icw=="
].map((b) => Buffer.from(b, "base64").toString("utf8"));

for (const forbidden of decodedForbidden) {
  assert.ok(!contentLower.includes(forbidden), `content.js must not contain "${forbidden}"`);
}
assert.equal(/\d{9,}/.test(contentRaw), false, "content.js must not contain 9+ consecutive digits");

// 3. Verify CV skills structure (4 categories: 8, 8, 9, 4 skills; non-empty notes; no levels/ratings)
assert.equal(SKILL_GROUPS.length, 4);
assert.equal(SKILL_TABS.length, 4);
assert.deepEqual(
  SKILL_GROUPS.map((g) => g.skills.length),
  [8, 8, 9, 4]
);

const allSkills = SKILL_GROUPS.flatMap((g) => g.skills);
for (const skill of allSkills) {
  assert.equal(typeof skill.name, "string");
  assert.equal(typeof skill.note, "string");
  assert.ok(skill.note.trim().length > 0, `skill "${skill.name}" must have a note`);
  for (const bannedKey of ["level", "percent", "rating", "years"]) {
    assert.equal(skill[bannedKey], undefined, `skill "${skill.name}" must not have ${bannedKey}`);
  }
}

console.log("Verification passed: wavyClip math, real portfolio content, skills notes, and privacy checks OK.");
