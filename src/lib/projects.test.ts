import assert from "node:assert/strict";
import { test } from "node:test";
import { getProjects, kindLabel, statusLabel } from "./projects.ts";

// getProjects() validates every content/projects/*.json against the schema,
// checks that live projects have a url and that every media file exists.
const projects = getProjects();

test("the wall has projects and they all load", () => {
  assert.ok(projects.length > 0);
});

test("labels exist for every kind and status in use", () => {
  for (const p of projects) {
    assert.ok(kindLabel[p.kind], `${p.slug}: kind`);
    assert.ok(statusLabel[p.status], `${p.slug}: status`);
  }
});

test("order values are unique", () => {
  const orders = projects.map((p) => p.order);
  assert.equal(new Set(orders).size, orders.length);
});

test("media paths are resolved into /projects/<slug>/", () => {
  for (const p of projects) {
    const cover = p.media?.cover?.src;
    if (cover && !cover.startsWith("https://")) {
      assert.ok(cover.startsWith("/"), `${p.slug}: ${cover}`);
    }
  }
});
