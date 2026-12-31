import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import shared from "../shared.cjs";

const scripts = JSON.parse(readFileSync("scripts.json", "utf8"));
const families = [
  "routes",
  "scheduling",
  "production",
  "networks",
  "selection",
  "location",
];
const load = (name) => readFileSync("src/" + name + ".js", "utf8");
const normal = shared.core();
const reversed = [...families].reverse();
const reordered = Function(
  scripts
    .filter((name) => name !== "app")
    .map((name) => load(families.includes(name) ? reversed.shift() : name))
    .join("\n;\n") + "\n;return {ids, names, model, settings, readBookmarks}",
)();
assert.deepEqual(reordered.ids, normal.ids);
assert.deepEqual(reordered.names, normal.names);
for (const [i, setting] of normal.settings.entries()) {
  assert.deepEqual(reordered.model(i, setting[3]), normal.model(i, setting[3]));
}
// This digest pins the public release mapping independently of new registrations.
assert.equal(
  createHash("sha256")
    .update(JSON.stringify(normal.ids.slice(0, 59)))
    .digest("hex"),
  "fe16f07b300226205c6fc1e4f8c7859f9edbc2b5b6c308b4841e30d6c4e9106c",
);
const { readBookmarks } = reordered;
const available = [...normal.ids].reverse();
let data = JSON.stringify([
  0,
  0,
  58,
  59,
  -1,
  1.5,
  null,
  "unknown",
  "set-cover",
]);
const storage = {
  getItem: () => data,
  setItem(key, value) {
    assert.equal(key, "atlas-saved");
    data = value;
  },
};
const wanted = ["tsp", "hub-location", "set-cover"];
assert.deepEqual(readBookmarks(storage, available), wanted);
assert.deepEqual(JSON.parse(data), wanted);
assert.deepEqual(readBookmarks(storage, available), wanted);
assert.deepEqual(
  readBookmarks(
    {
      getItem: () => "[7]",
      setItem() {
        throw Error("quota");
      },
    },
    available,
  ),
  ["set-cover"],
);
console.log("Catalog order, stable slots and legacy bookmarks passed");
