const { test } = require("node:test");
const assert = require("node:assert/strict");
const { ONASIS_BRAND: brand } = require("../dist/brand/tokens");
const { renderBrandCss } = require("../scripts/export-brand-css.cjs");
test("brand roles are platform-neutral and the CSS artifact reflects them", () => {
  const css = renderBrandCss();
  for (const [role, values] of Object.entries(brand.typography)) {
    assert.ok(css.includes("--onasis-" + role + "-size: " + values.size + "px;"));
    assert.ok(css.includes("--onasis-" + role + "-weight: " + values.weight + ";"));
    assert.ok(css.includes("--onasis-" + role + "-line-height: " + values.lineHeight + ";"));
    assert.ok(Object.values(brand.font.weights).includes(values.weight));
  }
  assert.ok(css.includes("--onasis-gutter: " + brand.layout.gutter + "px;"));
  assert.ok(css.includes("--onasis-control-radius: " + brand.radius.pill + "px;"));
  assert.ok(css.includes("--onasis-action: " + brand.colors.action + ";"));
});
