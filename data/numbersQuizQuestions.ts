import { QuizQuestion } from "./quizQuestions";

export const numbersQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Jaká klávesová zkratka se používá pro psaní do buňky v Apple Numbers?",
    options: [
      { text: "CMD + Enter", isCorrect: false, feedback: "To není správná zkratka pro editaci buňky." },
      { text: "Option + Enter", isCorrect: true, feedback: "Správně! Option + Enter (nebo šipky) aktivuje editaci buňky." },
      { text: "Space + Enter", isCorrect: false, feedback: "Tato kombinace nefunguje pro editaci buňky." },
      { text: "Tab + Enter", isCorrect: false, feedback: "Tab přesune kurzor, ale neaktivuje editaci." }
    ],
    hint: "Je to kombinace s Option klávesou a Enter nebo šipkami."
  },
  {
    id: 2,
    question: "Co dělá klávesová zkratka CMD + Shift + V v Apple Numbers?",
    options: [
      { text: "Vložit pouze hodnoty", isCorrect: true, feedback: "Přesně! Tato zkratka vloží pouze hodnoty bez formátování." },
      { text: "Vložit pouze formátování", isCorrect: false, feedback: "To je CMD + Option + V." },
      { text: "Vložit vše včetně formátování", isCorrect: false, feedback: "To je standardní CMD + V." },
      { text: "Vložit jako obrázek", isCorrect: false, feedback: "Tato zkratka neexistuje." }
    ],
    hint: "Tato zkratka je užitečná, když chcete vložit data bez formátování ze zdroje."
  },
  {
    id: 3,
    question: "Která funkce sečte pouze viditelné řádky, když používáte filtry?",
    options: [
      { text: "SUM", isCorrect: false, feedback: "SUM sečte všechny buňky, i ty skryté filtrem." },
      { text: "SUBTOTAL", isCorrect: true, feedback: "Správně! SUBTOTAL ignoruje řádky skryté filtrem." },
      { text: "SUMIF", isCorrect: false, feedback: "SUMIF filtruje podle podmínky, ale ne podle viditelnosti." },
      { text: "TOTAL", isCorrect: false, feedback: "Tato funkce neexistuje v Numbers." }
    ],
    hint: "Tato funkce je užitečná při práci s filtrovanými daty."
  },
  {
    id: 4,
    question: "Jaká funkce umožňuje hledat hodnotu v jednom sloupci a vrátit výsledek z jiného sloupce?",
    options: [
      { text: "FIND", isCorrect: false, feedback: "FIND hledá text v rámci buňky, ne mezi sloupci." },
      { text: "VLOOKUP", isCorrect: false, feedback: "VLOOKUP existuje, ale XLOOKUP je modernější a lepší." },
      { text: "XLOOKUP", isCorrect: true, feedback: "Přesně! XLOOKUP je moderní a flexibilnější než starý VLOOKUP." },
      { text: "SEARCH", isCorrect: false, feedback: "SEARCH hledá text, ne hodnoty mezi sloupci." }
    ],
    hint: "Je to modernější verze starší funkce, která začíná na X."
  },
  {
    id: 5,
    question: "Kdy byla aplikace Apple Numbers poprvé představena?",
    options: [
      { text: "7. srpna 2007", isCorrect: true, feedback: "Správně! Numbers byly představeny spolu s iWork suite." },
      { text: "30. září 1985", isCorrect: false, feedback: "To je datum, kdy Excel byl exkluzivně pro Apple." },
      { text: "6. června 2006", isCorrect: false, feedback: "To je datum spuštění Google Sheets." },
      { text: "1. ledna 2010", isCorrect: false, feedback: "Numbers byly představeny dříve." }
    ],
    hint: "Bylo to v roce 2007, stejný rok jako první iPhone."
  },
  {
    id: 6,
    question: "Co řekl Steve Jobs při představení Apple Numbers?",
    options: [
      { text: "Numbers jsou nejrychlejší tabulkový procesor.", isCorrect: false, feedback: "Rychlost nebyla hlavní téma." },
      { text: "Numbers jsou tu pro lidi, kteří chtějí vytvářet krásné dokumenty, ne jen počítat.", isCorrect: true, feedback: "Přesně! Jobs zdůraznil design a krásu." },
      { text: "Numbers nahradí Excel.", isCorrect: false, feedback: "Jobs to takto neřekl." },
      { text: "Numbers jsou zdarma pro všechny.", isCorrect: false, feedback: "To nebylo hlavní sdělení." }
    ],
    hint: "Jobs zdůraznil, že tabulkové procesory se za 20 let nezměnily a Numbers jsou jiné."
  },
  {
    id: 7,
    question: "Jaká klávesová zkratka smaže celý řádek v Apple Numbers?",
    options: [
      { text: "CMD + Delete", isCorrect: false, feedback: "To smaže obsah buňky, ne řádek." },
      { text: "CMD + Option + Delete", isCorrect: true, feedback: "Správně! Tato kombinace smaže celý řádek." },
      { text: "CMD + Shift + Delete", isCorrect: false, feedback: "Tato kombinace nefunguje pro mazání řádku." },
      { text: "Option + Delete", isCorrect: false, feedback: "To smaže slovo, ne řádek." }
    ],
    hint: "Je to kombinace CMD, Option a Delete."
  },
  {
    id: 8,
    question: "Která funkce vypočítá aritmetický průměr hodnot?",
    options: [
      { text: "MEAN", isCorrect: false, feedback: "Tato funkce neexistuje v Numbers." },
      { text: "AVERAGE", isCorrect: true, feedback: "Přesně! AVERAGE vypočítá aritmetický průměr." },
      { text: "MEDIAN", isCorrect: false, feedback: "MEDIAN najde střední hodnotu, ne průměr." },
      { text: "MODE", isCorrect: false, feedback: "MODE najde nejčastější hodnotu." }
    ],
    hint: "Je to anglické slovo pro průměr."
  },
  {
    id: 9,
    question: "Co je hlavní rozdíl mezi Apple Numbers a Microsoft Excel podle filosofie Apple?",
    options: [
      { text: "Numbers jsou rychlejší než Excel.", isCorrect: false, feedback: "Rychlost není hlavní rozdíl." },
      { text: "Numbers kladou důraz na krásu a design dokumentů.", isCorrect: true, feedback: "Správně! Numbers byly navrženy pro vytváření krásných dokumentů." },
      { text: "Numbers mají více funkcí než Excel.", isCorrect: false, feedback: "Excel má obvykle více funkcí." },
      { text: "Numbers jsou zdarma, Excel je placený.", isCorrect: false, feedback: "To není hlavní filosofický rozdíl." }
    ],
    hint: "Apple zdůrazňuje, že Numbers jsou navrženy pro krásu, ne jen pro počítání."
  },
  {
    id: 10,
    question: "Jaká klávesová zkratka přesune kurzor na konec dat v tabulce?",
    options: [
      { text: "CMD + End", isCorrect: false, feedback: "End klávesa funguje jinak na Macu." },
      { text: "CMD + šipky", isCorrect: true, feedback: "Správně! CMD + šipky přesune kurzor na konec dat." },
      { text: "Option + šipky", isCorrect: false, feedback: "To přesune kurzor o slovo, ne na konec dat." },
      { text: "Shift + šipky", isCorrect: false, feedback: "To vybere buňky, ne přesune kurzor." }
    ],
    hint: "Je to kombinace CMD a šipek."
  },
  {
    id: 11,
    question: "Která funkce umožňuje sečíst hodnoty pouze pokud splňují určité podmínky?",
    options: [
      { text: "SUM", isCorrect: false, feedback: "SUM sečte všechny hodnoty bez podmínek." },
      { text: "SUMIFS", isCorrect: true, feedback: "Přesně! SUMIFS umožňuje sečíst hodnoty podle více podmínek." },
      { text: "COUNTIFS", isCorrect: false, feedback: "COUNTIFS počítá buňky, ne sčítá hodnoty." },
      { text: "IFSUM", isCorrect: false, feedback: "Tato funkce neexistuje." }
    ],
    hint: "Je to kombinace SUM a IF s možností více podmínek."
  },
  {
    id: 12,
    question: "Co je důležité při formátování tabulky pro správné filtrování?",
    options: [
      { text: "Používat pouze čísla, ne text.", isCorrect: false, feedback: "Text je v pořádku, pokud je správně formátován." },
      { text: "Rozlišovat co je header, co je klíč a co je hodnota.", isCorrect: true, feedback: "Správně! Správné rozlišení umožňuje efektivní filtrování." },
      { text: "Používat pouze jeden sloupec.", isCorrect: false, feedback: "Tabulky obvykle mají více sloupců." },
      { text: "Nepoužívat barvy.", isCorrect: false, feedback: "Barvy mohou být užitečné, ale nejsou klíčové pro filtrování." }
    ],
    hint: "Je důležité rozlišovat strukturu dat - hlavičky, klíče a hodnoty."
  },
  {
    id: 13,
    question: "Která funkce se používá pro výpočet složeného úročení?",
    options: [
      { text: "INTEREST", isCorrect: false, feedback: "Tato funkce neexistuje v Numbers." },
      { text: "POWER", isCorrect: true, feedback: "Správně! POWER se používá pro výpočet úroků a složené úročení." },
      { text: "MULTIPLY", isCorrect: false, feedback: "MULTIPLY jen násobí, nepočítá složené úročení." },
      { text: "COMPOUND", isCorrect: false, feedback: "Tato funkce neexistuje." }
    ],
    hint: "Je to funkce, která umožňuje umocňování čísel."
  },
  {
    id: 14,
    question: "Co znamená IRR v kontextu tabulek?",
    options: [
      { text: "Internal Rate of Return - vnitřní výnosové procento", isCorrect: true, feedback: "Přesně! IRR se používá pro finanční analýzy investic." },
      { text: "Internal Revenue Rate - vnitřní daňová sazba", isCorrect: false, feedback: "To není správná zkratka." },
      { text: "Interest Rate Return - úroková sazba návratnosti", isCorrect: false, feedback: "To není správná definice." },
      { text: "Investment Return Rate - míra návratnosti investice", isCorrect: false, feedback: "Blízko, ale správná zkratka je jiná." }
    ],
    hint: "Je to finanční funkce používaná pro hodnocení investic."
  },
  {
    id: 15,
    question: "Jaká klávesová zkratka vybere všechny buňky do konce dat?",
    options: [
      { text: "CMD + A", isCorrect: false, feedback: "To vybere celou tabulku, ne jen do konce dat." },
      { text: "CMD + Shift + šipky", isCorrect: true, feedback: "Správně! Tato kombinace vybere buňky do konce dat." },
      { text: "Shift + šipky", isCorrect: false, feedback: "To vybere jen několik buňek, ne do konce." },
      { text: "CMD + Option + šipky", isCorrect: false, feedback: "Tato kombinace nefunguje pro výběr do konce." }
    ],
    hint: "Je to kombinace CMD, Shift a šipek."
  },
  {
    id: 16,
    question: "Který tabulkový procesor je považován za 'otce' všech tabulkových procesorů?",
    options: [
      { text: "Excel", isCorrect: false, feedback: "Excel přišel později." },
      { text: "VisiCalc", isCorrect: true, feedback: "Správně! VisiCalc z roku 1979 změnil počítače z hraček na pracovní nástroje." },
      { text: "Lotus 1-2-3", isCorrect: false, feedback: "Lotus přišel po VisiCalc." },
      { text: "Google Sheets", isCorrect: false, feedback: "Google Sheets jsou velmi mladé." }
    ],
    hint: "Byl vytvořen v roce 1979 pro Apple II."
  },
  {
    id: 17,
    question: "Co je podmíněné formátování v tabulkách?",
    options: [
      { text: "Formátování, které se aplikuje pouze za určitých podmínek.", isCorrect: true, feedback: "Přesně! Podmíněné formátování mění vzhled buňky podle hodnoty nebo podmínky." },
      { text: "Formátování, které se aplikuje vždy.", isCorrect: false, feedback: "To je běžné formátování, ne podmíněné." },
      { text: "Formátování pouze pro čísla.", isCorrect: false, feedback: "Podmíněné formátování funguje i pro text." },
      { text: "Formátování, které nelze změnit.", isCorrect: false, feedback: "Podmíněné formátování lze vždy změnit." }
    ],
    hint: "Umožňuje automaticky změnit barvu nebo styl buňky podle hodnoty."
  },
  {
    id: 18,
    question: "Proč je lepší používat čísla místo měny při práci s daty v tabulkách?",
    options: [
      { text: "Čísla jsou přesnější než měna.", isCorrect: false, feedback: "Přesnost není hlavní důvod." },
      { text: "Čísla umožňují lepší matematické operace a analýzy.", isCorrect: true, feedback: "Správně! Čísla jsou flexibilnější pro výpočty a analýzy." },
      { text: "Čísla zabírají méně místa.", isCorrect: false, feedback: "To není hlavní důvod." },
      { text: "Čísla vypadají lépe.", isCorrect: false, feedback: "Měna může vypadat lépe pro prezentaci." }
    ],
    hint: "Je to o flexibilitě při práci s daty a výpočtech."
  },
  {
    id: 19,
    question: "Co je identifikátor řádku v kontextu tabulek?",
    options: [
      { text: "Číslo řádku v tabulce.", isCorrect: false, feedback: "To je jen pozice řádku." },
      { text: "Unikátní hodnota, která jednoznačně identifikuje každý řádek v tabulce.", isCorrect: true, feedback: "Správně! Identifikátor řádku je unikátní hodnota pro každý záznam." },
      { text: "Název sloupce.", isCorrect: false, feedback: "To je header, ne identifikátor řádku." },
      { text: "Barva řádku.", isCorrect: false, feedback: "Barva není identifikátor." }
    ],
    hint: "Je to hodnota, která jednoznačně rozlišuje každý řádek od ostatních."
  },
  {
    id: 20,
    question: "Jaký je doporučený postup, pokud chcete vytvořit hezký Excel soubor?",
    options: [
      { text: "Vytvořit ho přímo v Excelu s pečlivým formátováním.", isCorrect: false, feedback: "To může být složité." },
      { text: "Vytvořit ho v Numbers a pak exportovat do Excelu.", isCorrect: true, feedback: "Správně! Numbers jsou navrženy pro krásu, takže je lepší začít tam." },
      { text: "Použít pouze základní formátování.", isCorrect: false, feedback: "To není optimální řešení." },
      { text: "Použít šablonu z internetu.", isCorrect: false, feedback: "To může fungovat, ale není to doporučený postup." }
    ],
    hint: "Numbers byly navrženy pro vytváření krásných dokumentů, takže je dobré začít tam."
  }
];


