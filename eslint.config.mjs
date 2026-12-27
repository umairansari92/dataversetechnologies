import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Ignore build artifacts and preserved legacy static site directories
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "legacy/**"]),
]);

export default eslintConfig;
