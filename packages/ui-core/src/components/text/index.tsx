import { cn } from "@utils/cn";
import {
  PolymorphicComponentPropsWithRef,
  PolymorphicRef,
} from "@utils/text-types";
import { cva, VariantProps } from "class-variance-authority";
import { forwardRef } from "react";

const headingVariants = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  "title-large": "h2",
  "title-medium": "h3",
  "title-small": "h4",
  "title-xs": "h5",
  "body-large": "p",
  "body-medium": "p",
  "body-small": "p",
  caption: "span",
} as const;

const textVariants = cva("", {
  variants: {
    variant: {
      h1: "sw:text-8xl sw:leading-none sw:font-semibold sw:tracking-tight",
      h2: "sw:text-7xl sw:leading-none sw:font-semibold sw:tracking-tight",
      h3: "sw:text-6xl sw:leading-tight sw:font-semibold sw:tracking-tight",
      h4: "sw:text-5xl sw:leading-tight sw:font-semibold",
      h5: "sw:text-4xl sw:leading-tight sw:font-semibold",
      "title-lg": "sw:text-3xl sw:leading-snug sw:font-semibold",
      "title-md": "sw:text-2xl sw:leading-snug sw:font-semibold",
      "title-sm": "sw:text-xl sw:leading-normal sw:font-semibold",
      "title-xs": "sw:text-lg sw:leading-normal sw:font-semibold",
      "body-lg": "sw:text-base sw:leading-relaxed",
      "body-md": "sw:text-sm sw:leading-normal",
      "body-sm": "sw:text-xs sw:leading-normal",
      caption: "sw:text-xxs sw:tracking-tight",
    },
    align: {
      left: "sw:text-left",
      center: "sw:text-center",
      right: "sw:text-right",
      justify: "sw:text-justify",
    },
    colorScheme: {
      default: "sw:text-slate-900",
      muted: "sw:text-slate-600",
      subtle: "sw:text-slate-500",
      primary: "sw:text-brand-950",
      success: "sw:text-success-600",
      warning: "sw:text-warning-600",
      error: "sw:text-error-600",
      inverse: "sw:text-white",
    },
  },
  defaultVariants: {
    variant: "body-md",
    align: "left",
    colorScheme: "default",
  },
});

export type TextProps<C extends React.ElementType> =
  PolymorphicComponentPropsWithRef<C, VariantProps<typeof textVariants>>;

type TextComponent = <C extends React.ElementType = "p">(
  props: TextProps<C>
) => React.ReactElement | null;

// @ts-expect-error - unexpected typing errors
const Text: TextComponent = forwardRef(
  // @ts-expect-error - unexpected typing errors
  <C extends React.ElementType = "p">(
    { as, variant, align, colorScheme, className, ...props }: TextProps<C>,
    ref?: PolymorphicRef<C>
  ) => {
    const Component =
      as ||
      (variant && typeof variant === "string" && variant in headingVariants
        ? headingVariants[variant as keyof typeof headingVariants]
        : "p");

    return (
      <Component
        ref={ref}
        className={cn(
          textVariants({
            variant,
            align,
            colorScheme,
          }),
          className
        )}
        {...props}
      />
    );
  }
);

// @ts-expect-error - unexpected typing errors
Text.displayName = "Text";

export { Text, textVariants };
