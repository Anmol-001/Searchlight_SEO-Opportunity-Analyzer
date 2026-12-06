import * as React from "react";

import { cn } from "@/lib/utils";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("text-sm font-semibold leading-none text-ink dark:text-slate-100", className)}
      {...props}
    />
  );
}

export { Label };
