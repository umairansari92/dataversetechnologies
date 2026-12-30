import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import ts from "typescript";
import sharp from "sharp";

const blocked = [];
const excluded = new Set([
  "node_modules",
  ".git",
  ".next",
  "coverage",
  ".vercel",
  "out",
  "dist",
  "build",
]);
const indicators = [
  /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/,
  /(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[\w]{60,}|AKIA[A-Z0-9]{16}|sk-(?:proj-)?[a-zA-Z0-9_-]{32,})/,
  /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql):\/\/[^/<\s:@]+:[^/<\s@]+@/,
  /(?:API_KEY|AUTH_SECRET|ACCESS_TOKEN|DATABASE_PASSWORD|PASSWORD)\s*[:=]\s*["'][^\s"'<>]{10,}["']/i,
  /NEXT_PUBLIC_[A-Z_]*(?:PASSWORD|PRIVATE_KEY|SECRET|AUTH_TOKEN|MONGODB_URI)\b/,
];
let files = 0,
  modules = 0,
  images = 0;
function inspectModule(file, source) {
  modules++;
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const browser = tree.statements.some(
    (statement) =>
      ts.isExpressionStatement(statement) &&
      ts.isStringLiteral(statement.expression) &&
      statement.expression.text === "use client",
  );
  const flag = (reason) => blocked.push(file + " " + reason);
  function visit(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      if (
        browser &&
        /(?:^node:|\/server\/|^server-only$)/.test(node.moduleSpecifier.text)
      )
        flag("server import in client");
    }
    if (ts.isNewExpression(node) || ts.isCallExpression(node)) {
      if (
        /^(?:Function|eval|document\.write|.+\.insertAdjacentHTML)$/.test(
          node.expression.getText(tree),
        )
      )
        flag("dynamic code or raw markup");
    }
    if (ts.isPropertyAccessExpression(node)) {
      if (["innerHTML", "outerHTML"].includes(node.name.text)) flag("raw HTML");
      if (
        browser &&
        node.expression.getText(tree) === "process.env" &&
        !node.name.text.startsWith("NEXT_PUBLIC_")
      )
        flag("private configuration in browser");
    }
    if (
      ts.isJsxAttribute(node) &&
      node.name.getText(tree) === "dangerouslySetInnerHTML"
    ) {
      const escaped =
        file === "src/app/(public)/page.tsx" &&
        source.includes('type="application/ld+json"') &&
        /JSON\.stringify\(\s*buildOrganizationStructuredData\(\)\s*,?\s*\)\s*\.replaceAll\(\s*"<",\s*"\\\\u003c"/.test(
          source,
        ) &&
        /__html:\s*structured\s*}/.test(node.getText(tree));
      if (!escaped) flag("unreviewed HTML injection");
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
}
async function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const file = relative(".", path).split(sep).join("/");
    if (excluded.has(entry.name)) continue;
    if (entry.isDirectory()) {
      await walk(path);
      continue;
    }
    if (entry.isSymbolicLink()) {
      blocked.push(file + " symbolic link");
      continue;
    }
    // Local environment files are intentionally never opened.
    if (/^\.env(?:\.|$)/.test(entry.name) && entry.name !== ".env.example") continue;
    if (/^public\/.*\.(webp|png|jpe?g|avif)$/i.test(file)) {
      images++;
      try {
        const decoded = sharp(path, {
          failOn: "warning",
          limitInputPixels: 16_000_000,
        });
        const meta = await decoded.metadata();
        if (
          !["webp", "jpeg", "avif", "heif", "png"].includes(meta.format) ||
          meta.pages > 1
        )
          throw Error();
        await decoded.stats();
      } catch {
        blocked.push(file + " unreadable media");
      }
    }
    if (
      !/\.(?:[cm]?[jt]sx?|json|md|yaml|yml|html|css|svg|example|toml|txt|sh|xml)$/i.test(
        file,
      )
    )
      continue;
    files++;
    const source = readFileSync(path, "utf8");
    if (indicators.some((pattern) => pattern.test(source)))
      blocked.push(file + " possible credential");
    if (/^src\/.*\.[jt]sx?$/.test(file) || file === "next.config.ts")
      inspectModule(file, source);
  }
}
await walk(".");
console.log(
  `Credential patterns: ${files} text files. Static source rules: ${modules} modules. Decoded public images: ${images}.`,
);
if (blocked.length) {
  console.error(blocked.join("\n"));
  process.exitCode = 1;
}
