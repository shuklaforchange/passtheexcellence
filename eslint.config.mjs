import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    // Default ignores of eslint-config-next.
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Nothing under public/ is authored here - it is static assets plus the
    // PDF.js worker copied verbatim from the package. The previous pattern
    // named a .mjs file that does not exist, so ESLint spent every run
    // reporting ~1700 warnings inside a 1.2MB minified vendor bundle.
    "public/**",
    "node_modules/**",
  ]),
]);

export default eslintConfig;
