import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef(
  ({ className, readOnly, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        readOnly={readOnly}
        data-slot="textarea"
        className={cn(
          "placeholder:text-muted-foreground flex min-h-[60px] w-full min-w-0 rounded-md border border-gray-300 bg-transparent px-3 py-2 text-base outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus:border-blue-500 focus:ring-blue-500 transition-all",
          readOnly ? "cursor-not-allowed caret-transparent text-black" : "",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };