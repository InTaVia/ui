import type { Meta, StoryObj } from "@storybook/react-vite";
import { ItalicIcon } from "lucide-react";

import { Toggle } from "@/toggle";

const meta = {
	title: "Components/Toggle",
	component: Toggle,
} satisfies Meta<typeof Toggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		"aria-label": "Toggle italic",
	},
	render(args) {
		return (
			<Toggle {...args}>
				<ItalicIcon aria-hidden="true" className="h-4 w-4" />
			</Toggle>
		);
	},
};
