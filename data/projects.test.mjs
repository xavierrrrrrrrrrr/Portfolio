import { test } from "node:test";
import assert from "node:assert/strict";
import { getProjects } from "./projects.js";

for (const lang of ["en", "fr"]) {
  test(`getProjects(${lang}) returns localized projects`, () => {
    const projects = getProjects(lang);
    assert.ok(Array.isArray(projects));
    assert.ok(projects.length > 0);
    for (const p of projects) {
      assert.ok(p.id);
      assert.ok(p.fullTitle);
      assert.ok(p.description);
      assert.ok(Array.isArray(p.tags));
    }
  });
}

test("en and fr produce different copy", () => {
  const en = getProjects("en");
  const fr = getProjects("fr");
  assert.notEqual(en[0].fullTitle, fr[0].fullTitle);
});
