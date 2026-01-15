import type { ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "../../lib/utils";
import { CaretDownIcon } from "@phosphor-icons/react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode;
}

export function Select({ children, className, ...props }: SelectProps) {
  return (
    <div className="relative w-full max-w-[280px]">
      <select
        {...props}
        className={cn(
          "w-full border backdrop-blur-xs border-white outline-0 bg-[#1d1d1dcb] h-[88px] appearance-none rounded-xl py-4 px-12 text-white ",
          className
        )}
      >
        {children}
      </select>
      <div className="absolute top-[50%] translate-y-[-50%] right-12 flex items-center text-white">
        <CaretDownIcon size={20} weight="bold" />
      </div>
    </div>
  );
}
