import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../lib";

interface ContainerProps extends ComponentProps<"div"> {
  centered?: boolean;
  asChild?: boolean;
}

export function Container({
  children,
  className,
  centered = true,
  asChild = false,
  ...props
}: ContainerProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      className={cn('container', centered && 'mx-auto', className)}
      data-slot="container"
      {...props}
    >
      {children}
    </Comp>
  );
}