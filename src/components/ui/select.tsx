import type { SelectHTMLAttributes } from "react";
import { cn } from "../../lib/utils";
import { CaretDownIcon } from "@phosphor-icons/react";

interface option {
  value: string;
  name: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: option[];
}

export function Select({ className, options, ...props }: SelectProps) {
  return (
    <div className="relative w-full max-w-[280px]">
      <select
        {...props}
        className={cn(
          "w-full border border-white outline-0 bg-[#1d1d1dcb] h-[88px] appearance-none rounded-xl py-4 px-12 text-white ",
          className
        )}
      >
        {options.map((op) => (
          <option
            key={op.value}
            value={op.value}
            className="bg-[#1d1d1d] text-white"
          >
            {op.name}
          </option>
        ))}
      </select>
      <div className="absolute top-[50%] translate-y-[-50%] right-12 flex items-center text-white">
        <CaretDownIcon size={20} weight="bold" />
      </div>
    </div>
  );
}
