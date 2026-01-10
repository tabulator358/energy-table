export interface SocialismQuizOption {
  text: string;
  label: string; // "Socialista", "Liberál", "Socialista s kapitalistickou tváří"
}

export interface SocialismQuizQuestion {
  id: number;
  question: string;
  options: SocialismQuizOption[];
}

export const socialismusQuizQuestions: SocialismQuizQuestion[] = [
  {
    id: 1,
    question: "Zákonník práce by se měl:",
    options: [
      { text: "Udělat nepovinný, jen jako výchozí rámec smluv", label: "Liberál" },
      { text: "Motivační příspěvek lidem, kteří podepíšou smlouvu podle zákonníku práce", label: "Socialista s kapitalistickou tváří" },
      { text: "Omezit, zachovat jen základní pravidla", label: "Socialista" },
      { text: "Zachovat", label: "Socialista" },
    ],
  },
  {
    id: 2,
    question: "Měli by rezidenti mít slevu na parkování?",
    options: [
      { text: "Ano, parkování je veřejná služba pro občany", label: "Socialista" },
      { text: "Ano, ale měl by mít zároveň možnost vyměnit možnost parkování za jeho tržní hodnotu", label: "Socialista s kapitalistickou tváří" },
      { text: "Ne, veřejný prostor patří všem stejně, když už, měl pronajímat za tržní cenu", label: "Liberál" },
    ],
  },
  {
    id: 3,
    question: "Je dobré, že památkáři zajišťují krásu města?",
    options: [
      { text: "Ano, stát musí chránit kulturní dědictví před soukromými zájmy", label: "Socialista" },
      { text: "Ano, ale mělo by to být rozumnější", label: "Socialista" },
      { text: "Ne, majitel má mít právo nakládat se svým majetkem podle svého uvážení", label: "Liberál" },
    ],
  },
  {
    id: 4,
    question: "Měli by dárci krve dostávat tržní odměnu?",
    options: [
      { text: "Ne, darování má být nezištný akt solidarity", label: "Socialista" },
      { text: "Ne přímé peníze, ale měli by mít daňové úlevy nebo vitamíny zdarma", label: "Socialista" },
      { text: "Ano, krev je vzácné aktivum a cena by měla motivovat k vyšší nabídce", label: "Liberál" },
    ],
  },
  {
    id: 5,
    question: "Měl by se legalizovat prodej orgánů?",
    options: [
      { text: "Ne", label: "Socialista" },
      { text: "Pouze pod přísnou státní regulací a jen pro státní nemocnice", label: "Socialista" },
      { text: "Ano, člověk je vlastníkem svého těla a má právo prodat jeho části", label: "Liberál" },
    ],
  },
  {
    id: 6,
    question: "Měla by být dálniční síť privatizována?",
    options: [
      { text: "Ne, strategická infrastruktura musí patřit lidu/státu", label: "Socialista" },
      { text: "Ne, ale cena užívání silnic by měla odrážet vzácnost, cena by měla vzácnost silnice v daný čas (správným pricingem předcházet kolonám)", label: "Socialista s kapitalistickou tváří" },
      { text: "Ano, soukromé dálnice by byly kvalitnější a platili by je jen ti, co je využívají", label: "Liberál" },
    ],
  },
  {
    id: 7,
    question: "Právo vypouštět emise (poškozování zdraví druhých)",
    options: [
      { text: "Stát musí emise přísně regulovat nebo zakázat v zájmu kolektivu", label: "Socialista" },
      { text: "Znečišťovatel by měl platit emisní povolenky/daně/platby, které se rozdělí poškozeným", label: "Liberál" },
      { text: "Emise neškodí, a každý by měl mít právo je vypouštět podle potřeby", label: "Socialista" },
    ],
  },
  {
    id: 8,
    question: "Stát a zakázané látky (drogy)",
    options: [
      { text: "Ano, stát musí chránit zdraví občanů i za cenu represí", label: "Socialista" },
      { text: "Stát by měl škodlivé látky regulovat, danit a léčit závislé", label: "Socialista" },
      { text: "Lidé by měli platit vysoké poplatky za užívání drog", label: "Socialista s kapitalistickou tváří" },
      { text: "Ne, každý má právo nakládat se svým vědomím a tělem dle uvážení", label: "Liberál" },
    ],
  },
];

