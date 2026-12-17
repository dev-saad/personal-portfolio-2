import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: [
      ".next/**",
      ".tmp-verify/**",
      ".agents/**",
      "app/**",
      "components/**",
      "lib/**",
      "stores/**",
      "node_modules/**",
    ],
  },
];

export default eslintConfig;
