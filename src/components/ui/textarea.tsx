import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-24 w-full resize-y rounded-xl border border-slate-300 dark:border-night-600 bg-white dark:bg-night-900 px-3.5 py-3 text-base text-ink dark:text-slate-100 shadow-sm transition-[border-color,box-shadow] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:border-emerald-600 dark:focus-visible:border-emerald-400 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-100 dark:focus-visible:ring-emerald-400/20 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
