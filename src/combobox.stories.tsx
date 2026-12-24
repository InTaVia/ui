import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Button } from "@/button";
import {
	ComboBox,
	ComboBoxButton,
	ComboBoxContent,
	ComboBoxEmpty,
	ComboBoxInput,
	ComboBoxItem,
	ComboBoxTrigger,
} from "@/combobox";
import { Dialog, DialogContent, DialogTrigger } from "@/dialog";

const meta = {
	title: "Components/ComboBox",
	component: ComboBox,
} satisfies Meta<typeof ComboBox>;

export default meta;

type Story = StoryObj;

export const Default: Story = {
	render() {
		const people = [
			"Durward Reynolds",
			"Kenton Towne",
			"Therese Wunsch",
			"Benedict Kessler",
			"Katelyn Rohan",
		];

		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		const [selectedPerson, setSelectedPerson] = useState(people[0]!);

		const [searchTerm, setSearchTerm] = useState("");

		const filteredPeople =
			searchTerm === ""
				? people
				: people.filter((person) => {
						return person.toLowerCase().includes(searchTerm.toLowerCase());
				  });

		return (
			<ComboBox value={selectedPerson} onValueChange={setSelectedPerson}>
				<ComboBoxTrigger className="w-[200px]">
					<ComboBoxInput
						onChange={(event) => {
							setSearchTerm(event.currentTarget.value);
						}}
					/>
					<ComboBoxButton />
				</ComboBoxTrigger>
				<ComboBoxContent>
					{filteredPeople.map((person) => {
						return (
							<ComboBoxItem key={person} value={person}>
								{person}
							</ComboBoxItem>
						);
					})}
					{filteredPeople.length === 0 ? <ComboBoxEmpty>Nothing found.</ComboBoxEmpty> : null}
				</ComboBoxContent>
			</ComboBox>
		);
	},
};

export const DialogCombobox: Story = {
	render() {
		const people = [
			"Durward Reynolds",
			"Kenton Towne",
			"Therese Wunsch",
			"Benedict Kessler",
			"Katelyn Rohan",
		];

		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		const [selectedPerson, setSelectedPerson] = useState(people[0]!);

		const [searchTerm, setSearchTerm] = useState("");

		const filteredPeople =
			searchTerm === ""
				? people
				: people.filter((person) => {
						return person.toLowerCase().includes(searchTerm.toLowerCase());
				  });

		return (
			<Dialog>
				<DialogTrigger asChild>
					<Button>Click me</Button>
				</DialogTrigger>
				<DialogContent>
					<ComboBox value={selectedPerson} onValueChange={setSelectedPerson}>
						<ComboBoxTrigger className="w-[200px]">
							<ComboBoxInput
								onChange={(event) => {
									setSearchTerm(event.currentTarget.value);
								}}
							/>
							<ComboBoxButton />
						</ComboBoxTrigger>
						<ComboBoxContent>
							{filteredPeople.map((person) => {
								return (
									<ComboBoxItem key={person} value={person}>
										{person}
									</ComboBoxItem>
								);
							})}
							{filteredPeople.length === 0 ? <ComboBoxEmpty>Nothing found.</ComboBoxEmpty> : null}
						</ComboBoxContent>
					</ComboBox>
				</DialogContent>
			</Dialog>
		);
	},
};
