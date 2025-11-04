import {
  colors,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
} from "@repo/tokens";
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "url";
import { formatColorName } from "../utils/format-color-name";
import { toKebabCase } from "../utils/to-kebab-case";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputDir = path.join(__dirname, "../../dist");
mkdirSync(outputDir, { recursive: true });

function generateTokensCSS(): string {
  const lines: string[] = [];

  lines.push("/**");
  lines.push(" * Subweb Design System V2 Tokens");
  lines.push(" * Auto-generated from @repo/tokens");
  lines.push(" * DO NOT EDIT MANUALLY");
  lines.push(" */");
  lines.push("");
  lines.push(":root {");

  // Generate CSS variables from colors object
  Object.entries(colors).forEach(([colorName, colorValue]) => {
    const cssVariableName = toKebabCase(colorName);
    const displayName = formatColorName(colorName);

    lines.push(`  /* Color ${displayName} */`);

    if (typeof colorValue === "string") {
      lines.push(`  --color-${cssVariableName}: ${colorValue};`);
    } else if (typeof colorValue === "object" && colorValue !== null) {
      Object.entries(colorValue).forEach(([shade, color]) => {
        if (typeof color === "string") {
          lines.push(`  --color-${cssVariableName}-${shade}: ${color};`);
        } else {
          console.warn(
            `⚠️ Skipping invalid color value for ${colorName}.${shade}`
          );
        }
      });
    } else {
      console.warn(`⚠️ Skipping invalid color value for ${colorName}`);
    }

    lines.push("");
  });

  // Font Sizes
  lines.push("  /* Font Sizes */");
  Object.entries(fontSizes).forEach(([key, value]) => {
    lines.push(`  --font-size-${key}: ${value};`);
  });
  lines.push("");

  // Font Weights
  lines.push("  /* Font Weights */");
  Object.entries(fontWeights).forEach(([key, value]) => {
    lines.push(`  --font-weight-${key}: ${value};`);
  });
  lines.push("");

  // Line Heights
  lines.push("  /* Line Heights */");
  Object.entries(lineHeights).forEach(([key, value]) => {
    lines.push(`  --line-height-${key}: ${value};`);
  });
  lines.push("");

  // Font Families
  lines.push("  /* Font Families */");
  Object.entries(fontFamilies).forEach(([key, value]) => {
    lines.push(`  --font-family-${key}: ${value};`);
  });

  lines.push("}");
  lines.push("");

  return lines.join("\n");
}

function generateTailwindCSS(): string {
  const lines: string[] = [];

  lines.push("/**");
  lines.push(" * Tailwind v4 Theme with Design Tokens");
  lines.push(" * Auto-generated from @repo/tokens");
  lines.push(" * DO NOT EDIT MANUALLY");
  lines.push(" * Usage:");
  lines.push(' * @import "tailwindcss";');
  lines.push(' * @import "@repo/themes/tailwind.css";');
  lines.push(" */");
  lines.push("");
  lines.push('@import "tailwindcss" prefix(sw);');
  lines.push('@import "./tokens.css";');
  lines.push("");
  lines.push("@theme inline {");

  // Generate CSS variables from colors object
  Object.entries(colors).forEach(([colorName, colorValue]) => {
    const cssVariableName = toKebabCase(colorName);
    const displayName = formatColorName(colorName);

    lines.push(`  /* Color ${displayName} */`);

    if (typeof colorValue === "string") {
      lines.push(
        `  --color-${cssVariableName}: var(--color-${cssVariableName});`
      );
    } else if (typeof colorValue === "object" && colorValue !== null) {
      lines.push(`  --color-${cssVariableName}-*: initial;`);
      Object.keys(colorValue).forEach((shade) => {
        lines.push(
          `  --color-${cssVariableName}-${shade}: var(--color-${cssVariableName}-${shade});`
        );
      });
    }

    lines.push("");
  });

  // Font Sizes
  lines.push("  /* Font Sizes */");
  lines.push("  --text-*: initial;");
  Object.keys(fontSizes).forEach((key) => {
    lines.push(`  --text-${key}: var(--font-size-${key});`);
  });
  lines.push("");

  // Font Family
  lines.push("  /* Font Family */");
  Object.entries(fontFamilies).forEach(([key]) => {
    if (key === "primary") {
      lines.push(`  --font-family-${key}: var(--font-family-${key});`);
    }
  });

  lines.push("}");
  lines.push("");

  return lines.join("\n");
}

// Generate files
const tokensCSS = generateTokensCSS();
const tailwindCSS = generateTailwindCSS();

// Write to files
writeFileSync(path.join(outputDir, "tokens.css"), tokensCSS);
writeFileSync(path.join(outputDir, "tailwind.css"), tailwindCSS);

// Copy reset.css from src to dist
const resetSourcePath = path.join(__dirname, "../css/reset.css");
const resetDestPath = path.join(outputDir, "reset.css");
copyFileSync(resetSourcePath, resetDestPath);

console.log("✅ Generated tokens.css");
console.log("✅ Generated tailwind.css");
console.log("✅ Copied reset.css");
