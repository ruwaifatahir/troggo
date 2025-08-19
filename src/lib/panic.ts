import { PANIC_API_KEY, PANIC_API_URL } from "../environment";

export async function getNewsByCurrency(
    currency: "ethereum"
  ) {
    const url = `${PANIC_API_URL}/news/${encodeURIComponent(currency)}`;
  
    const res = await fetch(url, {
      headers: {
        "x-api-key": PANIC_API_KEY,
      },
    });
  
    if (!res.ok) throw new Error(`Crypto news error: ${res.status}`);
    return res.json();
  }