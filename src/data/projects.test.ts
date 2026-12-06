import assert from "node:assert/strict";
import { test } from "node:test";
import { kindLabel, projects, statusLabel } from "./projects.ts";

test("the wall has at least one project", () => {
  assert.ok(projects.length > 0);
});

test("every project has the required fields", () => {
  for (const project of projects) {
    assert.ok(project.slug, "slug must be set");
    assert.match(project.slug, /^[a-z0-9-]+$/, `bad slug: ${project.slug}`);
    assert.ok(project.title, `${project.slug}: title must be set`);
    assert.ok(project.tagline, `${project.slug}: tagline must be set`);
    assert.ok(project.description, `${project.slug}: description must be set`);
    assert.ok(project.highlights.length > 0, `${project.slug}: highlights`);
    assert.ok(kindLabel[project.kind], `${project.slug}: unknown kind`);
    assert.ok(statusLabel[project.status], `${project.slug}: unknown status`);
  }
});

test("slugs are unique", () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("live projects link somewhere, and links are https", () => {
  for (const project of projects) {
    if (project.status === "live") {
      assert.ok(project.url, `${project.slug} is live but has no url`);
    }
    if (project.url) {
      assert.match(project.url, /^https:\/\//, `${project.slug}: url`);
    }
  }
});

test("images point into /public and have dimensions", () => {
  for (const project of projects) {
    if (!project.image) continue;
    assert.match(project.image.src, /^\//);
    assert.ok(project.image.width > 0 && project.image.height > 0);
    assert.ok(project.image.alt, `${project.slug}: image alt text`);
  }
});
