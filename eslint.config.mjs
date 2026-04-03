import js from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";

export default [
  {
    ignores: [
      "**/dist/**",
      "**/coverage/**",
      "**/playwright-report/**",
      "**/test-results/**",
      "node_modules/**"
    ]
  },
  js.configs.recommended,
  {
    files: [
      "packages/web-component/**/*.ts",
      "packages/react/**/*.ts",
      "packages/react/**/*.tsx",
      "packages/iframe-host/**/*.ts",
      "packages/demo-widget-chrome/**/*.ts",
      "packages/demo-widget-chrome/**/*.tsx",
      "packages/ssr-enhancer/**/*.ts",
      "apps/demo-web/**/*.ts",
      "apps/demo-web/**/*.tsx",
      "apps/demo-webcomponent/**/*.ts",
      "apps/demo-webcomponent/**/*.tsx",
      "apps/demo-iframe/**/*.ts",
      "apps/demo-iframe/**/*.tsx",
      "apps/demo-react/**/*.ts",
      "apps/demo-react/**/*.tsx"
    ],
    languageOptions: {
      globals: {
        Document: "readonly",
        HTMLElement: "readonly",
        HTMLIFrameElement: "readonly",
        HTMLInputElement: "readonly",
        HTMLSelectElement: "readonly",
        MutationObserver: "readonly",
        ParentNode: "readonly",
        ShadowRoot: "readonly",
        CustomEvent: "readonly",
        Event: "readonly",
        customElements: "readonly",
        document: "readonly",
        window: "readonly",
        Window: "readonly",
        MessageEvent: "readonly",
        URL: "readonly",
        URLSearchParams: "readonly",
        HTMLLabelElement: "readonly",
        HTMLButtonElement: "readonly",
        location: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        localStorage: "readonly",
        MediaQueryListEvent: "readonly"
      }
    }
  },
  {
    files: ["apps/demo-ssr/src/**/*.ts"],
    languageOptions: {
      globals: {
        process: "readonly",
        console: "readonly"
      }
    }
  },
  {
    files: ["playwright.config.ts", "vitest.config.ts", "tests/e2e/**/*.ts"],
    languageOptions: {
      globals: {
        process: "readonly"
      }
    }
  },
  {
    files: ["packages/core/**/*.ts"],
    languageOptions: {
      globals: {
        structuredClone: "readonly"
      }
    }
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    plugins: {
      "@typescript-eslint": tseslint
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_"
        }
      ]
    }
  },
  prettier
];
