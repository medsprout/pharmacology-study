// shadcn/ui dropdown-menu, restyled with MedSprout tokens (base-100 surface, --e-3, pill items).
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

export function DropdownMenuContent({ className, sideOffset = 8, ...props }) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "menu-pop z-50 min-w-[14rem] overflow-hidden rounded-2xl border border-base-content/8 bg-base-100 p-1.5 text-base-content shadow-float outline-none",
          className,
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

export function DropdownMenuItem({ className, inset, ...props }) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        "relative flex cursor-default items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.88rem] font-medium outline-none select-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[highlighted]:bg-base-content/6 [&_svg]:shrink-0 [&_svg]:text-base-content/55",
        inset && "pl-9",
        className,
      )}
      {...props}
    />
  );
}

export function DropdownMenuRadioItem({ className, children, ...props }) {
  return (
    <DropdownMenuPrimitive.RadioItem
      className={cn(
        "relative flex cursor-default items-center gap-2.5 rounded-xl py-2 pr-2.5 pl-9 text-[0.88rem] font-medium outline-none select-none data-[highlighted]:bg-base-content/6",
        className,
      )}
      {...props}
    >
      <span className="absolute left-3 grid size-4 place-items-center text-primary">
        <DropdownMenuPrimitive.ItemIndicator>
          <Check size={15} strokeWidth={2.6} />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

export function DropdownMenuLabel({ className, ...props }) {
  return <DropdownMenuPrimitive.Label className={cn("px-2.5 pt-2 pb-1 text-[0.7rem] font-semibold tracking-wide text-base-content/50 uppercase", className)} {...props} />;
}

export function DropdownMenuSeparator({ className, ...props }) {
  return <DropdownMenuPrimitive.Separator className={cn("mx-1 my-1.5 h-px bg-base-content/8", className)} {...props} />;
}
