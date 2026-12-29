"use client";

import { withFace } from "./lanes/buttons/slotted-face";
import { PressureFace } from "./lanes/buttons/pressure-face";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

import { cn } from "@/lib/utils";
import {
	getContrastColor,
	getLuminance,
	parseColor,
} from "@/lib/colorUtils";

const buttonVariants = cva(
	"inline-flex items-center justify-center dark:bg-zinc-500 dark:text-white whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative bg-primary text-primary-foreground hover:bg-primary/90 border border-primary/50 shadow-md before:absolute before:inset-0 before:border-t before:border-white/40 before:bg-gradient-to-b before:from-white/20 before:to-transparent cursor-pointer transition-transform duration-200 active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100 subpixel-antialiased gap-2",
	{
		variants: {
			variant: {
				default: "",
			},
			size: {
				default: "h-10 px-4 py-2 rounded-xl before:rounded-xl",
				sm: "h-9 rounded-lg px-3 before:rounded-xl",
				lg: "h-11 rounded-lg px-8 before:rounded-lg",
				icon: "h-10 w-10",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	color?: string;
	asChild?: boolean;
}

const RaisedButton = ({
	className,
	variant,
	size,
	color,
	asChild = false,
	children,
	style = {},
	...props
}: ButtonProps) => {
		const Comp = asChild ? Slot : "button";

		const dynamicStyles = React.useMemo(() => {
			if (!color) return {};

			try {
				const rgb = parseColor(color);
				if (!rgb) return {};

				const luminance = getLuminance(rgb);
				const textColor = getContrastColor(luminance);
				const borderOpacity = 0.5;
				const hoverOpacity = 0.9;
				const whiteBorderOpacity = 0.6;
				const whiteGradientOpacity = 0.3;
				const shadowOpacity = 0.2;
				const shadowSpread = "0px";
				const shadowBlur = "5px";

				return {
					backgroundColor: color,
					color: textColor,
					borderColor: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${borderOpacity})`,
					"--hover-bg": `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${hoverOpacity})`,
					"--border": `rgba(255, 255, 255, ${whiteBorderOpacity})`,
					"--gradient": `rgba(255, 255, 255, ${whiteGradientOpacity})`,
					"--shadow-color": `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${shadowOpacity})`,
					boxShadow: `0 4px ${shadowBlur} ${shadowSpread} var(--shadow-color)`,

				};
			} catch (e) {
				console.error("Error processing color:", e);
				return {};
			}
		}, [color]);

		const computedClassName = cn(
			buttonVariants({ variant, size, className }),
			color &&
				"hover:bg-[color:var(--hover-bg)] before:border-[color:var(--border)] before:from-[color:var(--gradient)] hover:opacity-80 overflow-hidden",
		);

		return (
			<Comp data-pressure-trigger=""
				className={cn("relative isolate", computedClassName)}
				style={{
					...style,
					...dynamicStyles,
				}}
				{...props}
			>
          {withFace(children, asChild, <span aria-hidden data-glass-host="" data-glass-tempo="quick"
            className="pointer-events-none absolute inset-[2px] -z-[1] rounded-[inherit]"><PressureFace trigger="[data-pressure-trigger]" material="clear" tint={.55} resting={{ bendMode: "bezel", tintColor: color ?? "#8ba4b8", bendDepth: .68, rimShine: .65 }} depressed={{ bendDepth: .33, shadowOffset: .21 }} /></span>)}
        </Comp>
		);
};
RaisedButton.displayName = "RaisedButton";

export { buttonVariants, RaisedButton, RaisedButton as Button };



export { RaisedButton as GlassRaisedButton };
export type GlassRaisedButtonProps = ButtonProps;
export default RaisedButton;
