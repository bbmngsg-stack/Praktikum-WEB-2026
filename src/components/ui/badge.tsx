import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
export function Badge({className, ...props}: ComponentProps<"span">) { return <span className={cn("badge", className)} {...props}/>; }
