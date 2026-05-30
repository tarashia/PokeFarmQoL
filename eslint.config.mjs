import { defineConfig } from "eslint/config";
import globals from "globals";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default defineConfig([{
    extends: compat.extends("eslint:recommended"),
    plugins: {},

    languageOptions: {
        globals: {
            ...globals.browser,
        },

        ecmaVersion: 2022,
        sourceType: "script",
    },

    rules: {
        indent: ["error", 4],
        "linebreak-style": ["error", "unix"],
        semi: ["error", "always"],
        curly: ["error", "all"],
        camelcase: ["error"],
        "no-var": ["error"],
        "prefer-const": ["error"],
        "no-trailing-spaces": ["error"],
        "multiline-comment-style": ["error", "starred-block"],

        "object-curly-newline": ["error", {
            ObjectExpression: {
                multiline: true,
                minProperties: 1,
            },

            ObjectPattern: {
                multiline: true,
            },

            ImportDeclaration: "never",

            ExportDeclaration: {
                multiline: true,
                minProperties: 3,
            },
        }],
    },
}]);