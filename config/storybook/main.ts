import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
	addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-links"],
	framework: {
		name: "@storybook/react-vite",
		options: {},
	},
	// staticDirs: ["../../public/"],
	stories: ["../../src/**/*.stories.@(ts|tsx)"],
};

export default config;
