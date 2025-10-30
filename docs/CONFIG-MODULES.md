# Config files and Node module type

This project sets "type": "module" in package.json, so Node treats .js files as ES modules. Some tooling (PostCSS, Tailwind, etc.) still commonly use CommonJS config files which require module.exports. To avoid runtime errors when Vite or PostCSS loads these config files, we include CommonJS config files with the .cjs extension.

Files added:
- postcss.config.cjs — PostCSS config (CommonJS)
- tailwind.config.cjs — Tailwind config (CommonJS)

Files removed (or avoid using):
- postcss.config.js — replaced by postcss.config.cjs
- tailwind.config.js — replaced by tailwind.config.cjs

If you later prefer ESM config files, you can name them with .mjs and export defaults (or convert to JS/TS ESM exports) and ensure downstream tools support ESM configs in your environment.
