import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckBox } from "@/checkbox";

const meta = {
	title: "Components/CheckBox",
	component: CheckBox,
} satisfies Meta<typeof CheckBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		defaultChecked: true,
		id: "story",
	},
	render(args) {
		return (
			<div className="flex items-center gap-2">
				<CheckBox {...args} />
				<label
					htmlFor={args.id}
					className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
				>
					Check this
				</label>
			</div>
		);
	},
};
