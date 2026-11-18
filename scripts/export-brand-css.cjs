const fs = require("node:fs");
const path = require("node:path");
const { ONASIS_BRAND: b } = require("../dist/brand/tokens");

function renderBrandCss() {
  const vars = {
    font: '"Poppins", ui-sans-serif, system-ui, sans-serif',
    navy: b.colors.navy, blue: b.colors.blue,
    action: b.colors.action, "action-hover": b.colors.actionHover,
    canvas: b.colors.canvas, text: b.colors.onDark,
    "text-secondary": b.colors.onDarkSecondary, "text-tertiary": b.colors.onDarkTertiary,
    yellow: b.colors.yellow, line: b.colors.darkLine, surface: b.colors.darkSurface,
    gutter: b.layout.gutter + "px", page: b.layout.pageRem + "rem",
    measure: b.layout.measureRem + "rem", narrow: b.layout.narrowRem + "rem",
    "media-card": b.layout.mediaCard + "px",
    "gutter-wide": b.layout.gutterWide + "px",
    "learn-text-secondary": b.colors.textSecondary,
    "learn-text-tertiary": b.colors.textTertiary,
    "learn-line": b.colors.line, "secondary-border": b.colors.secondaryBorder,
    "pressed-surface": b.colors.pressedSurface,
    "card-radius": b.card.radius + "px", "card-padding": b.card.padding + "px",
    "card-gap": b.card.gap + "px", "control-radius": b.radius.pill + "px",
    "control-min-height": b.control.minHeight + "px",
    "control-padding-x": b.control.paddingX + "px", "control-padding-y": b.control.paddingY + "px",
    "control-gap": b.control.gap + "px", "disabled-opacity": b.control.disabledOpacity,
  };
  for (const [name, value] of Object.entries(b.space)) vars["space-" + name] = value + "px";
  for (const [role, value] of Object.entries(b.typography)) {
    vars[role + "-size"] = value.size + "px";
    vars[role + "-weight"] = value.weight;
    vars[role + "-line-height"] = value.lineHeight;
    vars[role + "-tracking"] = value.trackingEm + "em";
  }
  return "/* Generated from @onasis/contracts src/brand/tokens.ts. Do not edit values here. */\n\n:root {\n"
    + Object.entries(vars).map(([name, value]) => "  --onasis-" + name + ": " + value + ";").join("\n")
    + "\n}\n";
}
if (require.main === module) {
  const target = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(__dirname, "../dist/brand/tokens.css");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, renderBrandCss());
  console.log("Generated brand CSS: " + target);
}
module.exports = { renderBrandCss };
