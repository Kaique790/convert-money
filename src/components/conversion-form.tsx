import { ArrowsCounterClockwiseIcon } from "@phosphor-icons/react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select } from "./ui/select";

export function ConversionForm() {
  return (
    <form className="relative z-10 px-4 pb-20 space-y-4 w-fit mx-auto mt-24">
      <Select options={[{ name: "EUA", value: "2a" }]} />
      <Input />
      <Select options={[{ name: "EUR", value: "2a" }]} />

      <div className="flex items-center gap-4">
        <Button className="w-full text-md" variant={"secondary"} type="submit">
          Converter
        </Button>
        <Button variant={"secondary"} type="button">
          <ArrowsCounterClockwiseIcon className="min-w-6 min-h-6" />
        </Button>
      </div>

      <div className="flex py-12 w-[280px] font-semibold bg-white/70 items-center justify-center text-lg text-black rounded-xl">
        <p>22,90 EUR</p>
      </div>
    </form>
  );
}
