import { ArrowsCounterClockwiseIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getAvailableCoins } from "../api/getAvailableCoin";
import { convertCoin } from "../api/convertCoin";
import { useState } from "react";

const conversionFormSchema = z.object({
  fromCoin: z.string().min(1, "Selecione a moeda de origem"),
  value: z.number("Digite um valor válido").min(0.01),
  toCoin: z.string().min(1, "Selecione a moeda de destino"),
});

type ConversionFormType = z.infer<typeof conversionFormSchema>;

export function ConversionForm() {
  const { data: availableCoins } = useQuery({
    queryKey: ["available-coins"],
    queryFn: getAvailableCoins,
  });

  const { mutateAsync: convertCoinFn } = useMutation({
    mutationFn: convertCoin,
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ConversionFormType>({
    resolver: zodResolver(conversionFormSchema),
  });

  const [convertedValue, setConvertedValue] = useState<number | string>(
    "Preencha os campos"
  );

  const toCoin = watch("toCoin");
  const fromCoin = watch("fromCoin");

  function invertSelectedCoins() {
    if (!fromCoin || !toCoin) return;

    setValue("fromCoin", toCoin);
    setValue("toCoin", fromCoin);
  }

  async function onSubmit({ fromCoin, toCoin, value }: ConversionFormType) {
    const conversion = await convertCoinFn({ fromCoin, toCoin, value });

    setConvertedValue(conversion);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative z-10 px-4 pb-20 space-y-4 w-fit mx-auto mt-24"
    >
      <Select
        className={errors.fromCoin && "border-red-500 shadow-red-500 shadow-md"}
        {...register("fromCoin")}
      >
        <option value="" selected>
          Selecionar moeda
        </option>
        {availableCoins?.map(({ code, name }) => (
          <option value={code}>
            {code} - {name}
          </option>
        ))}
      </Select>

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
      >
        <option value="" selected>
          Selecionar moeda
        </option>
        {availableCoins?.map(({ code, name }) => (
          <option value={code}>
            {code} - {name}
          </option>
        ))}
      </Select>

      <div className="flex items-center gap-4">
        <Button className="w-full text-md" variant={"secondary"} type="submit">
          Converter
        </Button>
        <Button
          className="group"
          onClick={invertSelectedCoins}
          variant={"secondary"}
          type="button"
        >
          <ArrowsCounterClockwiseIcon className="min-w-6 min-h-6  transition-transform duration-300 group-hover:-rotate-180" />
        </Button>
      </div>

      <div className="flex py-12 w-[280px] backdrop-blur-xs font-semibold bg-white/70 items-center justify-center text-lg text-black rounded-xl">
        <p>{Number(convertedValue).toFixed(2)}</p>
      </div>
    </form>
  );
}
