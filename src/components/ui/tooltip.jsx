// shadcn/ui tooltip, restyled: ink pill on light, light pill on dark.
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

export function TooltipProvider({ delayDuration = 300, ...props }) {
  return <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />;
}

/** Convenience wrapper: <Tip label="Search"><button/></Tip> */
export function Tip({ label, side = "bottom", children, className }) {
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          sideOffset={6}
          className={cn("menu-pop z-[60] rounded-full bg-base-content px-2.5 py-1 text-[0.75rem] font-medium text-base-100 shadow-float", className)}
        >
          {label}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
