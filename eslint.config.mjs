import globals from "globals";
import quality from "./eslint-rules/index.cjs";

// Portões de qualidade (regras em eslint-rules/, copiadas do vibe-coding-toolkit; não editar).
export default [
  { ignores: ["node_modules/**", "dist/**", "public/**", ".wrangler/**", "eslint-rules/**"] },
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { quality },
    rules: {
      "quality/max-lines": ["error", {
          max: 350,
          // Linha de base em 06/12/2026. Ao quebrar o arquivo, tirar daqui.
          ignore: ["src/pages/Home.jsx"],
        }],
      "quality/no-direct-console": ["error", { logger: "um adaptador de log" }],
    },
  },
  // Servidor de pré-renderização: o console é a saída dele.
  { files: ["server.js", "render.mjs"], rules: { "quality/no-direct-console": "off" } },
];
