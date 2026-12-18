import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("dictionaries share the same keys", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});/s);
  assert.ok(m);
  const d = JSON.parse(m[1]) as Record<string, Record<string, string>>;
  assert.deepEqual(Object.keys(d).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(d.en).sort(), Object.keys(d.pt).sort());
  assert.deepEqual(Object.keys(d.en).sort(), Object.keys(d.es).sort());
});
test("selector and saved preference, English default", () => {
  assert.match(PAGE, /data-lang="pt"/);
  assert.match(PAGE, /localStorage/);
  assert.match(PAGE, /\|\|"en"/);
});
test("readmes exist and link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"])
      assert.ok(text.includes(other), name + " links " + other);
  }
});
