import type { Tariff } from "./types";

/** Снимок ответа тестового API: показывается, когда API недоступен. */
export const FALLBACK_TARIFFS: Tariff[] = [
  {
    id: "forever",
    period: "Навсегда",
    price: 5990,
    full_price: 18990,
    is_best: true,
    text: "Для тех, кто хочет всегда быть в форме и поддерживать здоровье",
  },
  {
    id: "week",
    period: "1 неделя",
    price: 149,
    full_price: 999,
    is_best: false,
    text: "Чтобы просто начать",
  },
  {
    id: "month",
    period: "1 месяц",
    price: 399,
    full_price: 1690,
    is_best: false,
    text: "Чтобы получить первые результаты",
  },
  {
    id: "quarter",
    period: "3 месяца",
    price: 990,
    full_price: 3990,
    is_best: false,
    text: "Привести тело в порядок",
  },
];
