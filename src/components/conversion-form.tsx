import { ArrowsCounterClockwiseIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select } from "./ui/select";

const conversionFormSchema = z.object({
  fromCoin: z.string().min(1, "Selecione a moeda de origem"),
  value: z.number("Digite um valor válido").min(0.01),
  toCoin: z.string().min(1, "Selecione a moeda de destino"),
});

type ConversionFormType = z.infer<typeof conversionFormSchema>;

export function ConversionForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ConversionFormType>({
    resolver: zodResolver(conversionFormSchema),
  });

  console.log(errors);

  function onSubmit(data: ConversionFormType) {
    console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative z-10 px-4 pb-20 space-y-4 w-fit mx-auto mt-24"
    >
      <Select
        className={errors.fromCoin && "border-red-500 shadow-red-500 shadow-md"}
        {...register("fromCoin")}
        options={[{ name: "EUA", value: "2a" }]}
      />
      <Input
        className={errors.value && "border-red-500 shadow-red-500 shadow-md"}
        type="number"
        step="0.01"
        {...register("value", { valueAsNumber: true })}
        placeholder="Digite um valor aqui"
      />
      <Select
        className={errors.toCoin && "border-red-500 shadow-red-500 shadow-md"}
        {...register("toCoin")}
        options={[{ name: "EUR", value: "3a" }]}
      />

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
