import {
	type ComboboxButtonProps,
	type ComboboxInputProps,
	type ComboboxOptionProps,
	type ComboboxOptionsProps,
	type ComboboxProps,
	Combobox,
} from "@headlessui/react";
import * as PopperPrimitive from "@radix-ui/react-popper";
import { createPopperScope } from "@radix-ui/react-popper";
import * as Separator from "@radix-ui/react-separator";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import {
	type ComponentPropsWithoutRef,
	type ElementRef,
	type JSX,
	type ReactNode,
	forwardRef,
	Fragment,
} from "react";

import { cn } from "@/lib/cn";

const usePopperScope = createPopperScope();
const __scopeComboBox = { __scopeComboBox: [] };

//

type ComboBoxValue<
	TValue,
	TNullable extends boolean | undefined,
	TMultiple extends boolean | undefined,
> = TMultiple extends true ? Array<TValue> : TNullable extends true ? TValue | null : TValue;

type ComboBoxProps<
	TValue,
	TNullable extends boolean | undefined,
	TMultiple extends boolean | undefined,
> = Omit<ComboboxProps<TValue, TMultiple>, "children" | "nullable" | "onChange"> & {
	children: ReactNode;
	/** Allow clearing the value by clearing the text input. */
	nullable?: TNullable;
	onValueChange: (value: ComboBoxValue<TValue, TNullable, TMultiple>) => void;
};

export function ComboBox<
	TValue,
	TNullable extends boolean | undefined = undefined,
	TMultiple extends boolean | undefined = undefined,
>(props: ComboBoxProps<TValue, TNullable, TMultiple>): JSX.Element {
	const { children, nullable, onValueChange, ...rest } = props;

	const popperScope = usePopperScope(__scopeComboBox);

	/** Since v2, `headlessui` always emits `null` when the text input is cleared. */
	function onChange(value: unknown) {
		if (value === null && nullable !== true) return;
		onValueChange(value as ComboBoxValue<TValue, TNullable, TMultiple>);
	}

	return (
		<PopperPrimitive.Root {...popperScope}>
			<Combobox {...(rest as ComboboxProps<TValue, TMultiple>)} onChange={onChange}>
				{children}
			</Combobox>
		</PopperPrimitive.Root>
	);
}

ComboBox.displayName = "ComboBox";

//

type ComboBoxTriggerProps = ComponentPropsWithoutRef<"div">;
type ComboBoxTriggerElement = ElementRef<"div">;

export const ComboBoxTrigger = forwardRef<ComboBoxTriggerElement, ComboBoxTriggerProps>(
	function ComboBoxTrigger(props, forwardedRef): JSX.Element {
		const { children, className, ...rest } = props;

		const popperScope = usePopperScope(__scopeComboBox);

		return (
			<PopperPrimitive.Anchor asChild {...popperScope}>
				<div
					ref={forwardedRef}
					className={cn(
						"relative flex h-10 w-full items-center justify-between rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm focus-within:outline-none focus-within:ring-2 focus-within:ring-neutral-400 focus-within:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-neutral-50 dark:focus-within:ring-neutral-400 dark:focus-within:ring-offset-neutral-900",
						className,
					)}
					{...rest}
				>
					{children}
				</div>
			</PopperPrimitive.Anchor>
		);
	},
);

ComboBoxTrigger.displayName = "ComboBoxTrigger";

//

type ComboBoxInputProps = Omit<ComboboxInputProps, "as">;
type ComboBoxInputElement = ElementRef<"input">;

export const ComboBoxInput = forwardRef<ComboBoxInputElement, ComboBoxInputProps>(
	function ComboBoxInput(props, forwardedRef): JSX.Element {
		const { className, ...rest } = props;

		return (
			<Combobox.Input
				ref={forwardedRef}
				className={cn(
					"w-full min-w-0 bg-transparent pr-4 placeholder:text-neutral-400 focus:outline-none",
					className,
				)}
				{...rest}
			/>
		);
	},
);

ComboBoxInput.displayName = "ComboBoxInput";

//

type ComboBoxButtonProps = Omit<ComboboxButtonProps, "as">;
type ComboBoxButtonElement = ElementRef<"button">;

export const ComboBoxButton = forwardRef<ComboBoxButtonElement, ComboBoxButtonProps>(
	function ComboBoxButton(props, forwardedRef): JSX.Element {
		const { className, ...rest } = props;

		return (
			<Combobox.Button
				ref={forwardedRef}
				className={cn("absolute inset-y-0 right-0 pr-2", className)}
				{...rest}
			>
				<ChevronDownIcon aria-hidden="true" className="h-4 w-4 opacity-50" />
			</Combobox.Button>
		);
	},
);

ComboBoxButton.displayName = "ComboBoxButton";

//

type ComboBoxContentProps = Omit<
	ComboboxOptionsProps<"ul">,
	"as" | "children" | "modal" | "unmount"
> & {
	children: ReactNode;
};
type ComboBoxContentElement = ElementRef<"ul">;

export const ComboBoxContent = forwardRef<ComboBoxContentElement, ComboBoxContentProps>(
	function ComboBoxContent(props, forwardedRef): JSX.Element {
		const { children, className, ...rest } = props;

		const popperScope = usePopperScope(__scopeComboBox);

		// FIXME: this should be rendered in a portal, but `headlessui` does not
		// currently seem to work when wrapped in `@radix-ui/react-portal` and used
		// in a dialog..
		return (
			<PopperPrimitive.Content
				{...popperScope}
				align="start"
				collisionPadding={10}
				sideOffset={4}
				style={{
					/** Ensure border-box for `floating-ui` calculations. */
					boxSizing: "border-box",
					zIndex: 100,
					// oxlint-disable-next-line unicorn/no-useless-spread -- Custom properties are not allowed in `CSSProperties`.
					...{
						"--radix-combobox-content-transform-origin": "var(--radix-popper-transform-origin)",
						"--radix-combobox-content-available-width": "var(--radix-popper-available-width)",
						"--radix-combobox-content-available-height": "var(--radix-popper-available-height)",
						"--radix-combobox-trigger-width": "var(--radix-popper-anchor-width)",
						"--radix-combobox-trigger-height": "var(--radix-popper-anchor-height)",
					},
				}}
			>
				<Combobox.Options
					as="ul"
					/** Don't lock scrolling, and don't make the rest of the page inert. */
					modal={false}
					ref={forwardedRef}
					className={cn(
						"mt-1",
						"relative z-50 min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border border-neutral-100 bg-white text-neutral-700 shadow-md animate-in fade-in-80 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-400",
						className,
					)}
					style={{
						width: "var(--radix-combobox-trigger-width)",
						maxHeight: "var(--radix-combobox-content-available-height)",
					}}
					{...rest}
				>
					<div className="p-1">{children}</div>
				</Combobox.Options>
			</PopperPrimitive.Content>
		);
	},
);

ComboBoxContent.displayName = "ComboBoxContent";

//

type ComboBoxItemProps = Omit<ComboboxOptionProps<"li">, "as" | "children"> & {
	children: ReactNode;
};
type ComboBoxItemElement = ElementRef<"li">;

export const ComboBoxItem = forwardRef<ComboBoxItemElement, ComboBoxItemProps>(
	function ComboBoxItem(props, forwardedRef): JSX.Element {
		const { children, className, ...rest } = props;

		return (
			<Combobox.Option
				as="li"
				ref={forwardedRef}
				className={cn(
					"relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm font-medium outline-none focus:bg-neutral-100 data-[headlessui-state~=disabled]:pointer-events-none data-[headlessui-state~=active]:bg-neutral-100 data-[headlessui-state~=disabled]:opacity-50 dark:focus:bg-neutral-700 dark:data-[headlessui-state~=active]:bg-neutral-700",
					className,
				)}
				{...rest}
			>
				{({ selected }) => {
					return (
						<Fragment>
							{selected ? (
								<span className="absolute left-2 h-3.5 w-3.5 items-center justify-center">
									<CheckIcon aria-hidden="true" className="h-4 w-4" />
								</span>
							) : null}

							{children}
						</Fragment>
					);
				}}
			</Combobox.Option>
		);
	},
);

ComboBoxItem.displayName = "ComboBoxItem";

//

type ComboBoxSeparatorProps = ComponentPropsWithoutRef<typeof Separator.Root>;
type ComboBoxSeparatorElement = ElementRef<typeof Separator.Root>;

export const ComboBoxSeparator = forwardRef<ComboBoxSeparatorElement, ComboBoxSeparatorProps>(
	function ComboBoxSeparator(props, forwardedRef): JSX.Element {
		const { className, ...rest } = props;

		return (
			<Separator.Root
				ref={forwardedRef}
				className={cn("-mx-1 my-1 h-px bg-neutral-100 dark:bg-neutral-700", className)}
				{...rest}
			/>
		);
	},
);

ComboBoxSeparator.displayName = "ComboBoxSeparator";

//

type ComboBoxLabelProps = ComponentPropsWithoutRef<"div">;
type ComboBoxLabelElement = ElementRef<"div">;

export const ComboBoxLabel = forwardRef<ComboBoxLabelElement, ComboBoxLabelProps>(
	function ComboBoxLabel(props, forwardedRef): JSX.Element {
		const { children, className, ...rest } = props;

		return (
			<div
				ref={forwardedRef}
				className={cn(
					"py-1.5 pl-8 pr-2 text-sm font-semibold text-neutral-900 dark:text-neutral-300",
					className,
				)}
				{...rest}
			>
				{children}
			</div>
		);
	},
);

ComboBoxLabel.displayName = "ComboBoxLabel";

//

type ComboBoxEmptyProps = ComponentPropsWithoutRef<"div">;
type ComboBoxEmptyElement = ElementRef<"div">;

export const ComboBoxEmpty = forwardRef<ComboBoxEmptyElement, ComboBoxEmptyProps>(
	function ComboBoxEmpty(props, forwardedRef): JSX.Element {
		const { children, className, ...rest } = props;

		return (
			<div
				ref={forwardedRef}
				className={cn(
					"relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm font-medium outline-none",
					className,
				)}
				{...rest}
			>
				{children}
			</div>
		);
	},
);

ComboBoxEmpty.displayName = "ComboBoxEmpty";
