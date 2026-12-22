import js from "@eslint/js";
import security from "eslint-plugin-security";
import globals from "globals";

export default [
    js.configs.recommended,
    security.configs.recommended,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.amd,
                ...globals.jquery,
                google: true,
                lunr: true,
            },
        },

        rules: {
            indent: ["error", 4],
            "linebreak-style": ["error", "unix"],

            "no-unused-vars": ["error", {
                vars: "all",
                args: "none",
            }],

            quotes: ["error", "single"],
            "security/detect-object-injection": "off",
            semi: ["error", "always"],
        },
    },
];
