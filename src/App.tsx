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
    <section className="bg-hero w-screen md:h-screen">
      <Container className="relative z-10 md:flex md:items-center">
        <div>
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-semibold font-title leading-[100%] tracking-tight">
              O melhor e mais{" "}
              <span className="text-primary">prático conversor</span> de moedas!
            </h1>

            <p className="pt-4 max-w-[500px]">
              Lorem Ipsus simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
            </p>
          </div>
          <div className="flex flex-col gap-4 pt-12 md:flex-row">
            <Button>
              Converter agora <ArrowUpRightIcon />{" "}
            </Button>
            <Button variant={"outline"}>
              Mudanças em tempo real <ArrowUpRightIcon />
            </Button>
          </div>

          <div className="flex gap-2 w-fit mx-auto mt-16 text-black md:mx-0">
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
        </div>

        <ConversionForm />
      </Container>
    </section>
  );
}

export default App;
