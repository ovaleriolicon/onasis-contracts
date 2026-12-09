const test = require("node:test");
const assert = require("node:assert/strict");
const { ONASIS_BRAND: b } = require("../dist");
const { renderBrandCss } = require("../scripts/export-brand-css.cjs");
test("canonical brand roles generate valid CSS", () => {
  const css = renderBrandCss();
  assert.equal(b.version, 2);
  assert.equal(Object.hasOwn(b.colors, "yellow"), false);
  assert.doesNotMatch(css, /--onasis-yellow|undefined|null/);
  assert.ok(css.includes("--onasis-navy: " + b.colors.navy + ";"));
  assert.ok(css.includes("--onasis-action: " + b.colors.action + ";"));
  assert.ok(css.includes('--onasis-font: "' + b.font.family + '"'));
  for (const [role, v] of Object.entries(b.typography)) {
    assert.ok(css.includes("--onasis-" + role + "-weight: " + v.weight + ";"));
    assert.ok(Object.values(b.font.weights).includes(v.weight));
  }
  for (const [role, v] of Object.entries(b.space)) {
    assert.ok(css.includes("--onasis-space-" + role + ": " + v + "px;"));
  }
});
