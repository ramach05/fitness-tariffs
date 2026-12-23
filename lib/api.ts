import { FALLBACK_TARIFFS } from "./fallbackTariffs";
import type { Tariff } from "./types";

const TARIFFS_URL = "https://t-core.fit-hub.pro/Test/GetTariffs";

/**
 * Загружает список тарифов с бэкенда, а при недоступном API отдает снимок ответа.
 * @returns промис с массивом тарифов
 */
export const fetchTariffs = async (): Promise<Tariff[]> => {
  try {
    const res = await fetch(TARIFFS_URL);
    if (!res.ok) return FALLBACK_TARIFFS;

    const data = (await res.json()) as Tariff[];
    return data.length > 0 ? data : FALLBACK_TARIFFS;
  } catch {
    return FALLBACK_TARIFFS;
  }
};
