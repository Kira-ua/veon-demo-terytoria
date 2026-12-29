// Facts only from veon/client.json (contacts, products_services, C-002, C-005…C-007, C-014…C-016), checked 2026-12-29.
export const nb = "\u00a0";

export const site = {
  name: "Територія А",
  title: "Барбершоп у Львові «Територія А»: ціни та онлайн-запис",
  description:
    "Барбершоп «Територія А» у ТВК «Південний», Щирецька, 36. Чоловіча стрижка 550, 900 або 1 100 грн залежно від майстра. Щодня 10:00–21:00.",
  phone: "+380975579771",
  phoneText: "+380 97 557 97 71",
  email: "artemdemchuk2018@icloud.com",
  booking: "https://n807543.alteg.io/",
  tiktok: "https://www.tiktok.com/@territory_a_barbershop",
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("вулиця Щирецька 36 Львів")}`,
  futureNote: "Розділ у розробці",
};

const personal = (id: number) => `https://n807543.alteg.io/company/758805/personal/select-services?o=m${id}`;

export const masters = [
  { key: "viktoriia", name: "Вікторія", genitive: "Вікторії", level: "ТОП-Майстер", rating: "4,99", reviews: `77${nb}відгуків`, href: personal(3020387) },
  { key: "demian", name: "Дем’ян", genitive: "Дем’яна", level: "PRIME-Майстер", rating: "4,99", reviews: `383${nb}відгуки`, href: personal(2750820) },
  { key: "artem", name: "Артем", genitive: "Артема", level: "Ambassador", rating: "5,0", reviews: `209${nb}відгуків`, href: personal(2184135) },
] as const;

/** Prices in the order of `masters`; null: the master does not offer the service online; a pair is a range. */
export type Price = number | null | [number, number];
export type Service = { name: string; prices: [Price, Price, Price]; note?: string; rec?: string };

const both: Service = {
  name: "Чоловіча стрижка та стрижка бороди",
  prices: [850, 1350, 1700],
  note: `Дешевше, ніж окремо: на 200${nb}грн у${nb}Вікторії, на 400${nb}грн у${nb}Дем’яна й${nb}Артема`,
};
const cut: Service = { name: "Чоловіча стрижка", prices: [550, 900, 1100] };
const kids: Service = { name: "Дитяча стрижка", prices: [500, 850, 1050] };
const family: Service = { name: "Батько та син", prices: [900, 1550, 1950], rec: "R-011" };

export const priceGroups: { name: string; services: Service[] }[] = [
  { name: "Стрижки", services: [cut, { name: "Подовжена стрижка", prices: [700, 1050, 1300] }, { name: "Стрижка під одну насадку", prices: [400, 650, 700] }, kids] },
  { name: "Борода", services: [{ name: "Стрижка бороди", prices: [500, 850, 1000] }, { name: "Швидка корекція бороди (до 14 днів)", prices: [250, 400, 500] }] },
  { name: "Комплекси", services: [both, { name: "Стрижка під одну насадку та стрижка бороди", prices: [700, 950, 1450] }, family] },
  {
    name: "Колір і догляд",
    services: [
      { name: "Камуфлювання сивини", prices: [700, 700, 950] },
      { name: "Камуфлювання бороди", prices: [650, 650, 900] },
      { name: "Укладка волосся", prices: [null, 300, 400] },
      { name: "Депіляція гарячим воском", prices: [200, 300, 300] },
      { name: "Біозавивка волосся", prices: [null, [4500, 6500], [4500, 6500]] },
    ],
  },
];

/** The four quick choices of the `maistry` block. */
export const choices = [
  { label: "Чоловіча стрижка", prices: cut.prices as number[] },
  { label: "Стрижка + борода", prices: both.prices as number[] },
  { label: "Батько та син", prices: family.prices as number[] },
  { label: "Дитяча стрижка", prices: kids.prices as number[] },
];

export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, nb);
export const formatPrice = (p: number | [number, number]) => (Array.isArray(p) ? p.map(formatNumber).join("–") : formatNumber(p));
