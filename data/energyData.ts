export interface DeviceConsumption {
  device: string;
  period: string;
  consumption: string;
  price: string;
}

export interface MonthlyConsumption {
  month: string;
  share: string;
  description: string;
  value: number; // For chart
}

export interface EnergySource {
  name: string;
  share: number;
  trend: string;
  color: string;
}

export interface Tariff {
  household: string;
  company: string;
  usage: string;
  times: string;
  distributionPrice: string;
  requirements: string;
}

export interface PriceComponent {
  component: string;
  description: string;
  d01d: string;
  d25d: string;
}

export interface ComparisonRow {
  component: string;
  description: string;
  correct: string;
  wrong: string;
}

export const deviceConsumption: DeviceConsumption[] = [
  { device: "Lednice (A+++, moderní)", period: "za den", consumption: "0,3–0,7", price: "1,8 – 4,2 Kč" },
  { device: "TV (LED, 40–55\")", period: "1 hodina", consumption: "0,05–0,12", price: "0,3 – 0,72 Kč" },
  { device: "Notebook", period: "plné nabití", consumption: "0,03–0,06", price: "0,18 – 0,36 Kč" },
  { device: "Desktop PC", period: "hodina používání", consumption: "0,15–0,40", price: "0,9 – 2,4 Kč" },
  { device: "Mobil – iPhone 15 nabití", period: "plné nabití", consumption: "0,011 kWh", price: "0,07 Kč" },
  { device: "Žárovka LED (10W)", period: "1 hodina", consumption: "0,01", price: "0,06 Kč" },
  { device: "LED světlo (5W)", period: "1 hodina", consumption: "0,005", price: "0,03 Kč" },
  { device: "Ohřev 1 litru vody (20→100 °C)", period: "jednorázově", consumption: "0,09", price: "0,54 Kč" },
  { device: "Pračka", period: "1 cyklus", consumption: "0,5–1,2", price: "3 – 7,2 Kč" },
  { device: "Myčka", period: "1 cyklus", consumption: "1–1,5", price: "6 – 9 Kč" },
  { device: "Trouba (1 h rozehřevu + 1 h pečení)", period: "cca 2 hodiny", consumption: "2–3", price: "12 – 18 Kč" },
  { device: "Člověk", period: "1 hodina", consumption: "0,1 kWh", price: "0 Kč" }
];

export const monthlyConsumption: MonthlyConsumption[] = [
  { month: "Leden", share: "17 – 19 %", description: "Topí se naplno, svítí se, vaří se.", value: 18 },
  { month: "Únor", share: "15 – 16 %", description: "Topí se naplno.", value: 15.5 },
  { month: "Březen", share: "11 – 12 %", description: "Rána jsou mrazivá, topení stále jede.", value: 11.5 },
  { month: "Duben", share: "6 – 7 %", description: "Dotápění, už jen chladné dny.", value: 6.5 },
  { month: "Květen", share: "2 – 3 %", description: "Topení vypnuto. Jen ohřev vody a spotřebiče.", value: 2.5 },
  { month: "Červen", share: "2 %", description: "Minimum (dovolené, dlouhé dny, nesvítí se).", value: 2 },
  { month: "Červenec", share: "2 %", description: "Absolutní dno spotřeby.", value: 2 },
  { month: "Srpen", share: "2 %", description: "Minimum.", value: 2 },
  { month: "Září", share: "3 %", description: "Začíná se přitápět koncem měsíce.", value: 3 },
  { month: "Říjen", share: "7 – 8 %", description: "Rozjezd topné sezóny.", value: 7.5 },
  { month: "Listopad", share: "11 – 12 %", description: "Už se topí stabilně.", value: 11.5 },
  { month: "Prosinec", share: "16 – 18 %", description: "Topení naplno + Vánoce (pečení, svícení).", value: 17 }
];

export const energyMix: EnergySource[] = [
  { name: "Jaderné elektrárny", share: 42, trend: "Hlavní stabilní zdroj (Temelín, Dukovany)", color: "#3b82f6" },
  { name: "Uhelné elektrárny", share: 34.5, trend: "Výrazně klesající (meziroční propad výroby o 12 %)", color: "#6b7280" },
  { name: "Obnovitelné zdroje (OZE)", share: 18.5, trend: "Rychle rostoucí (hlavně díky fotovoltaice)", color: "#10b981" },
  { name: "Zemní plyn", share: 5, trend: "Doplňkový/špičkový zdroj", color: "#f59e0b" }
];

export const fixedTariffs: Tariff[] = [
  {
    household: "D01d",
    company: "C01d",
    usage: "Malá spotřeba (garáž, chata, zahradní domek)",
    times: "VT: 24 hod\nNT: 0 hod",
    distributionPrice: "Vysoká za kWh (cca 3 Kč)\nNízký měsíční paušál",
    requirements: "Standardní 1f nebo 3f elektroměr."
  },
  {
    household: "D02d",
    company: "C02d",
    usage: "Běžná spotřeba (svícení, vaření, spotřebiče)",
    times: "VT: 24 hod\nNT: 0 hod",
    distributionPrice: "Střední za kWh (cca 2,50 Kč)\nStřední měsíční paušál",
    requirements: "Standardní 1f nebo 3f elektroměr."
  }
];

export const volatileTariffs: Tariff[] = [
  {
    household: "D25d",
    company: "C25d",
    usage: "Ohřev vody (Bojler)",
    times: "VT: 16 hod\nNT: 8 hod",
    distributionPrice: "VT: Drahá\nNT: Levná (cca 0,50 Kč)",
    requirements: "Elektrický bojler v pevném rozvodu."
  },
  {
    household: "D26d",
    company: "C26d",
    usage: "Akumulační kamna (starší typy)",
    times: "VT: 16 hod\nNT: 8 hod",
    distributionPrice: "VT: Drahá\nNT: Levná",
    requirements: "Akumulační topení."
  },
  {
    household: "D27d",
    company: "C27d",
    usage: "Elektromobil (Wallbox)",
    times: "VT: 16 hod\nNT: 8 hod",
    distributionPrice: "VT: Drahá\nNT: Levná",
    requirements: "Nabíječka (Wallbox) a vlastnictví/leasing EV auta."
  },
  {
    household: "D57d*",
    company: "C45d",
    usage: "Přímotopy (Elektrické topení)",
    times: "VT: 4 hod\nNT: 20 hod",
    distributionPrice: "VT: Drahá\nNT: Levná",
    requirements: "Hybridní nebo přímotopné vytápění."
  },
  {
    household: "D57d*",
    company: "C56d",
    usage: "Tepelné čerpadlo",
    times: "VT: 2 hod\nNT: 22 hod",
    distributionPrice: "VT: Drahá\nNT: Levná",
    requirements: "Tepelné čerpadlo pro vytápění objektu."
  },
  {
    household: "D61d",
    company: "C60d\nC61d",
    usage: "Víkendový tarif (Chaty a chalupy)",
    times: "VT: Po-Pá\nNT: Pá-Ne",
    distributionPrice: "VT: Velmi drahá\nNT: Levná",
    requirements: "Žádný speciální spotřebič není nutný (jen u C61d)."
  }
];

export const priceComponents: PriceComponent[] = [
  {
    component: "Silová elektřina VT",
    description: "Cena za \"zboží\" ve vysokém tarifu. To, co vidíte v reklamě.",
    d01d: "2 695 Kč/MWh",
    d25d: "2 695 Kč/MWh"
  },
  {
    component: "Silová elektřina NT",
    description: "Cena za \"zboží\" v nízkém tarifu (noční proud).",
    d01d: "—",
    d25d: "2 395 Kč/MWh"
  },
  {
    component: "Stálý měsíční plat",
    description: "Administrativní poplatek obchodníkovi za vedení účtu.",
    d01d: "119 Kč/měsíc",
    d25d: "119 Kč/měsíc"
  },
  {
    component: "Distribuce VT",
    description: "Platba za dráty a přenos ve vysokém tarifu (drahé).",
    d01d: "3 392 Kč/MWh",
    d25d: "2 743 Kč/MWh"
  },
  {
    component: "Distribuce NT",
    description: "Platba za dráty v nízkém tarifu. Zde vzniká hlavní úspora.",
    d01d: "—",
    d25d: "138 Kč/MWh"
  },
  {
    component: "Jistič (rezervovaný příkon)",
    description: "Platba za kapacitu (hlavní jistič). U D25d je vyšší.",
    d01d: "cca 132 Kč/měsíc*",
    d25d: "cca 287 Kč/měsíc*"
  },
  {
    component: "Systémové služby",
    description: "Pro ČEPS na udržování rovnováhy v síti.",
    d01d: "171 Kč/MWh",
    d25d: "171 Kč/MWh"
  },
  {
    component: "POZE",
    description: "Dotace na obnovitelné zdroje (limitováno státem).",
    d01d: "495 Kč/MWh",
    d25d: "495 Kč/MWh"
  },
  {
    component: "Činnost OTE",
    description: "Poplatek operátorovi trhu.",
    d01d: "cca 5 Kč/měsíc",
    d25d: "cca 5 Kč/měsíc"
  },
  {
    component: "Daň z elektřiny",
    description: "Ekologická daň.",
    d01d: "28,30 Kč/MWh",
    d25d: "28,30 Kč/MWh"
  }
];

export const tariffComparison: ComparisonRow[] = [
  {
    component: "Silová elektřina",
    description: "Samotné \"zboží\". U D25d je část levnější díky nočnímu proudu (NT). U D01d je vše za jednotnou cenu.",
    correct: "36 227 Kč",
    wrong: "39 131 Kč"
  },
  {
    component: "Stálý měsíční plat",
    description: "Poplatek za vedení účtu/administrativu obchodníka.",
    correct: "1 728 Kč",
    wrong: "1 728 Kč"
  },
  {
    component: "Poplatek za distribuci",
    description: "Klíčový rozdíl. Platba za přenos dráty. U D25d je v nočním proudu (NT) téměř nulová. U D01d je extrémní.",
    correct: "14 617 Kč ✅\n(zde šetříte)",
    wrong: "49 250 Kč ❌\n(zde proděláváte)"
  },
  {
    component: "Poplatek za jistič",
    description: "Platba za rezervovaný příkon. U topných tarifů (D25d) je měsíčně vyšší než u běžných (D01d).",
    correct: "4 167 Kč",
    wrong: "1 917 Kč"
  },
  {
    component: "Ostatní poplatky",
    description: "POZE (obnovitelné zdroje), Systémové služby (ČEPS), OTE a Daň z elektřiny. Platí se za každou MWh stejně.",
    correct: "10 153 Kč",
    wrong: "10 153 Kč"
  },
  {
    component: "CELKEM K ÚHRADĚ",
    description: "Kolik skutečně zaplatíte za rok",
    correct: "66 892 Kč",
    wrong: "102 179 Kč"
  },
  {
    component: "Rozdíl",
    description: "",
    correct: "Základ",
    wrong: "+ 35 287 Kč navíc"
  }
];

export interface PriceData {
  hour: number;
  zima_EUR: number;
  leto_EUR: number;
  zima_CZK: number;
  leto_CZK: number;
}

export const priceDevelopment: PriceData[] = [
  { hour: 0, zima_EUR: 85, leto_EUR: 75, zima_CZK: 2150, leto_CZK: 1898 },
  { hour: 1, zima_EUR: 82, leto_EUR: 70, zima_CZK: 2075, leto_CZK: 1771 },
  { hour: 2, zima_EUR: 80, leto_EUR: 68, zima_CZK: 2024, leto_CZK: 1720 },
  { hour: 3, zima_EUR: 78, leto_EUR: 65, zima_CZK: 1973, leto_CZK: 1644 },
  { hour: 4, zima_EUR: 80, leto_EUR: 65, zima_CZK: 2024, leto_CZK: 1644 },
  { hour: 5, zima_EUR: 85, leto_EUR: 70, zima_CZK: 2150, leto_CZK: 1771 },
  { hour: 6, zima_EUR: 100, leto_EUR: 85, zima_CZK: 2530, leto_CZK: 2150 },
  { hour: 7, zima_EUR: 125, leto_EUR: 95, zima_CZK: 3162, leto_CZK: 2404 },
  { hour: 8, zima_EUR: 130, leto_EUR: 80, zima_CZK: 3289, leto_CZK: 2024 },
  { hour: 9, zima_EUR: 120, leto_EUR: 50, zima_CZK: 3036, leto_CZK: 1265 },
  { hour: 10, zima_EUR: 115, leto_EUR: 20, zima_CZK: 2910, leto_CZK: 506 },
  { hour: 11, zima_EUR: 110, leto_EUR: 5, zima_CZK: 2783, leto_CZK: 126 },
  { hour: 12, zima_EUR: 112, leto_EUR: -5, zima_CZK: 2834, leto_CZK: -126 },
  { hour: 13, zima_EUR: 110, leto_EUR: -10, zima_CZK: 2783, leto_CZK: -253 },
  { hour: 14, zima_EUR: 115, leto_EUR: -5, zima_CZK: 2910, leto_CZK: -126 },
  { hour: 15, zima_EUR: 120, leto_EUR: 10, zima_CZK: 3036, leto_CZK: 253 },
  { hour: 16, zima_EUR: 135, leto_EUR: 40, zima_CZK: 3416, leto_CZK: 1012 },
  { hour: 17, zima_EUR: 145, leto_EUR: 90, zima_CZK: 3668, leto_CZK: 2277 },
  { hour: 18, zima_EUR: 140, leto_EUR: 120, zima_CZK: 3542, leto_CZK: 3036 },
  { hour: 19, zima_EUR: 135, leto_EUR: 125, zima_CZK: 3416, leto_CZK: 3162 },
  { hour: 20, zima_EUR: 125, leto_EUR: 110, zima_CZK: 3162, leto_CZK: 2783 },
  { hour: 21, zima_EUR: 110, leto_EUR: 95, zima_CZK: 2783, leto_CZK: 2404 },
  { hour: 22, zima_EUR: 100, leto_EUR: 85, zima_CZK: 2530, leto_CZK: 2150 },
  { hour: 23, zima_EUR: 90, leto_EUR: 80, zima_CZK: 2277, leto_CZK: 2024 }
];

