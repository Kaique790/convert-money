import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, type, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={cn(
        "border border-white backdrop-blur-xs bg-[#1d1d1dcb] outline-0 w-full max-w-[280px] flex gap-4 rounded-xl py-8 px-12",
        className
      )}
      type={type}
    />
  );
}
