import { CoinIcon } from "./components/coin-icon";
import { Container } from "./components/container";

import {
  ArrowUpRightIcon,
  CurrencyBtcIcon,
  CurrencyDollarIcon,
  CurrencyEurIcon,
  CurrencyGbpIcon,
} from "@phosphor-icons/react";

import { Button } from "./components/ui/button";
import { ConversionForm } from "./components/conversion-form";

function App() {
  return (
    <section className="bg-hero w-screen">
      <Container className="relative z-10">
        <div className="text-center">
          <h1 className="text-5xl font-semibold font-title leading-[100%] tracking-tight">
            O melhor e mais{" "}
            <span className="text-primary">prático conversor</span> de moedas!
          </h1>

          <p className="pt-4">
            Lorem Ipsus simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>
        </div>
        <div className="flex flex-col gap-4 pt-12">
          <Button>
            Converter agora <ArrowUpRightIcon />{" "}
          </Button>
          <Button variant={"outline"}>
            Mudanças em tempo real <ArrowUpRightIcon />
          </Button>
        </div>

        <div className="flex gap-2 w-fit mx-auto mt-16 text-black">
          <CoinIcon>
            <CurrencyGbpIcon size={32} />
          </CoinIcon>

          <CoinIcon>
            <CurrencyGbpIcon size={32} />
            <CurrencyEurIcon size={32} />
          </CoinIcon>

          <CoinIcon>
            <CurrencyDollarIcon size={32} />
          </CoinIcon>

          <CoinIcon>
            <CurrencyDollarIcon size={32} />
            <CurrencyBtcIcon size={32} />
          </CoinIcon>
        </div>
      </Container>

      <ConversionForm />
    </section>
  );
}

export default App;
