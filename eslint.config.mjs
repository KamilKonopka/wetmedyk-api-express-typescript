import js from "@eslint/js";
import tsEslint from "typescript-eslint";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
    {
        ignores: [
            "node_modules/**",
            "dist/**",
            "build/**",
            "coverage/**"
        ]
    },

    js.configs.recommended,
    ...tsEslint.configs.recommended,

    {
        files: ["**/*.ts"],

        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.es2022
            }
        },

        rules: {
            "@typescript-eslint/no-explicit-any": "warn",
            "no-case-declarations": "warn",
            "no-useless-assignment": "warn",
            "@typescript-eslint/no-unsafe-function-type": "warn",
            "@typescript-eslint/ban-ts-comment": "warn",
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_"
                }
            ],

            "@typescript-eslint/no-shadow": "error",
            "@typescript-eslint/consistent-type-imports": "error",

            "no-console": "off",
            "no-debugger": "error",
            "prefer-const": "error",
            "no-var": "error",
            "eqeqeq": ["error", "always"],
            "curly": ["error", "all"],
            "semi": ["error", "always"],
            "quotes": ["error", "double"]
        }
    },
    prettier,
];
