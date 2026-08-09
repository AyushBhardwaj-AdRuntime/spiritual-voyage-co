import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CurrencyCode = "INR" | "USD" | "GBP" | "SAR";

/**
 * Indicative rates against 1 INR. These are display-only conversions so that a
 * global audience can read our prices — update them periodically. All bookings
 * are invoiced in INR.
 */
export const currencies: Record<
  CurrencyCode,
  { symbol: string; label: string; perInr: number; locale: string }
> = {
  INR: { symbol: "₹", label: "INR", perInr: 1, locale: "en-IN" },
  USD: { symbol: "$", label: "USD", perInr: 0.0115, locale: "en-US" },
  GBP: { symbol: "£", label: "GBP", perInr: 0.009, locale: "en-GB" },
  SAR: { symbol: "SR ", label: "SAR", perInr: 0.043, locale: "en-US" },
};

export const currencyCodes = Object.keys(currencies) as CurrencyCode[];

export function formatPrice(amountInr: number, code: CurrencyCode) {
  const { symbol, perInr, locale } = currencies[code];
  const converted = amountInr * perInr;
  const rounded = code === "INR" ? converted : Math.round(converted / 5) * 5;
  return `${symbol}${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(rounded)}`;
}

const STORAGE_KEY = "sxg-currency";

const CurrencyContext = createContext<{
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
}>({ currency: "INR", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("INR");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && stored in currencies) setCurrency(stored as CurrencyCode);
  }, []);

  const value = useMemo(
    () => ({
      currency,
      setCurrency: (code: CurrencyCode) => {
        setCurrency(code);
        window.localStorage.setItem(STORAGE_KEY, code);
      },
    }),
    [currency],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

/** Price formatted in the reader's selected currency. */
export function usePrice(amountInr: number) {
  const { currency } = useCurrency();
  return formatPrice(amountInr, currency);
}

/** Inline price in the reader's selected currency — safe to use inside loops. */
export function Price({ inr }: { inr: number }) {
  return <>{usePrice(inr)}</>;
}
