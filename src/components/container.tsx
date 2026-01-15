import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "max-w-[1280px] px-4 pt-26 mx-auto w-full md:pt-10",
        className
      )}
    >
      {children}
    </div>
  );
}
