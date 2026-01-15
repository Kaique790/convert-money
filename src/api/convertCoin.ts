import { api } from "../lib/axios";

interface CoinQuote {
  bid: string;
}

type GetQuoteResponse = Record<string, CoinQuote>;

interface ConvertCoinParams {
  fromCoin: string;
  toCoin: string;
  value: number;
}

export async function convertCoin({
  fromCoin,
  toCoin,
  value,
}: ConvertCoinParams) {
  if (fromCoin === toCoin) {
    return value;
  }

  const from = fromCoin.toUpperCase();
  const to = toCoin.toUpperCase();

  const usdFrom = from === "USD" ? 1 : await getQuote(from);
  const usdTo = to === "USD" ? 1 : await getQuote(to);

  const result = value * (usdTo / usdFrom);

  return result;
}

function isCrypto(coin: string) {
  const CRYPTO_COINS = ["BTC", "ETH", "SOL"];

  return CRYPTO_COINS.includes(coin);
}

async function getQuote(coin: string) {
  if (isCrypto(coin)) {
    const res = await api.get<GetQuoteResponse>(`/last/${coin}-USD`);
    const quote = Object.values(res.data)[0] as CoinQuote;

    // INVERTE: BTC-USD → USD-BTC
    return 1 / Number(quote.bid);
  }

  const res = await api.get<GetQuoteResponse>(`/last/USD-${coin}`);

  const quote = Object.values(res.data)[0];
  return Number(quote.bid);
}
