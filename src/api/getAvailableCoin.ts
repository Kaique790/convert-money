import { api } from "../lib/axios";

type AvailableCoinsResponse = Record<string, string>;

export async function getAvailableCoins() {
  const response = await api<AvailableCoinsResponse>("/available/uniq");

  const coinsArray = Object.entries(response.data).map(([code, name]) => ({
    code,
    name,
  }));
  return coinsArray;
}
