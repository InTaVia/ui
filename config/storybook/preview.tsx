import "@fontsource/inter/variable-full.css";
import "tailwindcss/tailwind.css";
import "~/config/storybook/preview.css";

import { type Decorator, type Preview } from "@storybook/react-vite";

import { Main } from "@/decorators/main.decorator";

export const decorators: Array<Decorator> = [Main];

export const globalTypes: NonNullable<Preview["globalTypes"]> = {
	colorScheme: {
		name: "color-scheme",
		description: "Toggle color scheme",
		toolbar: {
			icon: "mirror",
			items: ["light", "dark"],
		},
	},
};

export const initialGlobals = { colorScheme: "light" };

export const tags = ["autodocs"];

export const parameters: NonNullable<Preview["parameters"]> = {
	actions: {
		argTypesRegex: "^on[A-Z].*",
	},
	backgrounds: {
		disable: true,
	},
	controls: {
		matchers: {
			color: /(background|color)$/i,
			date: /Date$/,
		},
	},
};
