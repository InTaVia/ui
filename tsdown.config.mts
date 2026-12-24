import { defineConfig } from "tsdown";

export default defineConfig({
	copy: [{ from: "./src/tailwind-preset/*", to: "./dist/" }],
	dts: true,
	entry: ["./src/index.tsx"],
	fixedExtension: false,
	format: ["cjs", "esm"],
	minify: true,
	platform: "neutral",
	sourcemap: true,
	target: "es2021",
});
