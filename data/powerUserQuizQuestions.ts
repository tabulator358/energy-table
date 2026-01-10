import { QuizQuestion } from "./quizQuestions";

export const powerUserQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Proč je důležité psát všemi deseti prsty?",
    options: [
      { text: "Je to módní trend.", isCorrect: false, feedback: "Není to o módě, ale o efektivitě." },
      { text: "Zvyšuje rychlost psaní a umožňuje soustředit se na obsah, ne na klávesnici.", isCorrect: true, feedback: "Správně! Psaní všemi deseti výrazně zvyšuje produktivitu." },
      { text: "Je to povinné pro všechny programátory.", isCorrect: false, feedback: "Není to povinné, ale velmi užitečné." },
      { text: "Zabraňuje bolestem zápěstí.", isCorrect: false, feedback: "Může pomoci, ale hlavní důvod je rychlost a efektivita." }
    ],
    hint: "Spočívá to v rychlosti a schopnosti soustředit se na obsah."
  },
  {
    id: 2,
    question: "Co je hlavní výhoda používání klávesových zkratek oproti myši?",
    options: [
      { text: "Klávesové zkratky jsou vždy rychlejší než myš.", isCorrect: true, feedback: "Přesně! Klávesové zkratky jsou rychlejší a efektivnější." },
      { text: "Myš je vždy pomalejší než klávesnice.", isCorrect: false, feedback: "Není to vždy pravda, ale zkratky jsou obecně rychlejší." },
      { text: "Klávesové zkratky jsou snadnější na naučení.", isCorrect: false, feedback: "Naopak, zkratky vyžadují praxi, ale pak jsou rychlejší." },
      { text: "Myš se nedá použít na Macu.", isCorrect: false, feedback: "Myš se dá použít, ale zkratky jsou efektivnější." }
    ],
    hint: "Jde o rychlost a efektivitu práce."
  },
  {
    id: 3,
    question: "Jaká klávesová zkratka se používá pro vyhledávání textu v dokumentu nebo na stránce?",
    options: [
      { text: "CMD + F", isCorrect: true, feedback: "Správně! CMD + F otevře vyhledávání." },
      { text: "CMD + S", isCorrect: false, feedback: "To je pro uložení souboru." },
      { text: "CMD + H", isCorrect: false, feedback: "To skryje okno aplikace." },
      { text: "CMD + G", isCorrect: false, feedback: "To najde další výskyt po vyhledání." }
    ],
    hint: "Je to velmi běžná zkratka začínající na F."
  },
  {
    id: 4,
    question: "Co znamená 'čistý počítač' v kontextu Power User?",
    options: [
      { text: "Počítač bez prachu.", isCorrect: false, feedback: "To je fyzická čistota, ne digitální." },
      { text: "Počítač s organizovanými soubory, bez zbytečných aplikací a s dobrým systémem zálohování.", isCorrect: true, feedback: "Přesně! Jde o digitální organizaci a efektivitu." },
      { text: "Počítač s nejnovějším softwarem.", isCorrect: false, feedback: "To je důležité, ale není to hlavní význam." },
      { text: "Počítač bez internetu.", isCorrect: false, feedback: "To není správná definice." }
    ],
    hint: "Jde o organizaci a efektivitu, ne o fyzickou čistotu."
  },
  {
    id: 5,
    question: "Proč je důležité mít dobrý systém adresářů (složek)?",
    options: [
      { text: "Aby počítač běžel rychleji.", isCorrect: false, feedback: "Struktura složek neovlivňuje rychlost počítače." },
      { text: "Aby bylo možné rychle najít soubory a udržet přehled.", isCorrect: true, feedback: "Správně! Organizace šetří čas a zvyšuje produktivitu." },
      { text: "Aby se soubory automaticky zálohovaly.", isCorrect: false, feedback: "Zálohování je samostatná věc." },
      { text: "Aby se soubory nemohly ztratit.", isCorrect: false, feedback: "Dobrá organizace pomáhá, ale nezabrání ztrátě." }
    ],
    hint: "Jde o rychlé nalezení a přehlednost."
  },
  {
    id: 6,
    question: "Co je hlavní výhoda používání screenshotů a nahrávání obrazovky?",
    options: [
      { text: "Vypadá to profesionálně.", isCorrect: false, feedback: "To je vedlejší efekt, ne hlavní výhoda." },
      { text: "Umožňuje dokumentovat, sdílet a učit se efektivněji.", isCorrect: true, feedback: "Přesně! Screenshoty a nahrávání jsou mocné nástroje pro komunikaci a učení." },
      { text: "Zabírá to méně místa než text.", isCorrect: false, feedback: "Obrázky často zabírají více místa." },
      { text: "Je to rychlejší než psaní.", isCorrect: false, feedback: "Někdy ano, ale hlavní výhoda je v dokumentaci." }
    ],
    hint: "Jde o dokumentaci, sdílení a efektivní komunikaci."
  },
  {
    id: 7,
    question: "Jaká klávesová zkratka se používá pro pořízení screenshotu celé obrazovky na Macu?",
    options: [
      { text: "CMD + Shift + 3", isCorrect: true, feedback: "Správně! CMD + Shift + 3 pořídí screenshot celé obrazovky." },
      { text: "CMD + Shift + 4", isCorrect: false, feedback: "To je pro výběr oblasti." },
      { text: "CMD + S", isCorrect: false, feedback: "To je pro uložení." },
      { text: "CMD + P", isCorrect: false, feedback: "To je pro tisk." }
    ],
    hint: "Je to kombinace CMD, Shift a čísla."
  },
  {
    id: 8,
    question: "Proč je soukromí důležité při používání počítače?",
    options: [
      { text: "Aby vás nikdo nemohl najít.", isCorrect: false, feedback: "Soukromí není o skrývání, ale o kontrole dat." },
      { text: "Aby vaše osobní data byla pod vaší kontrolou a chráněná před zneužitím.", isCorrect: true, feedback: "Přesně! Soukromí je o kontrole nad vlastními daty." },
      { text: "Aby počítač běžel rychleji.", isCorrect: false, feedback: "Soukromí nesouvisí s rychlostí." },
      { text: "Aby se nemohly viry dostat do počítače.", isCorrect: false, feedback: "To je bezpečnost, ne soukromí." }
    ],
    hint: "Jde o kontrolu nad vlastními daty a jejich ochranu."
  },
  {
    id: 9,
    question: "Co je hlavní výhoda používání AI nástrojů pro Power User?",
    options: [
      { text: "AI nahradí všechny vaše dovednosti.", isCorrect: false, feedback: "AI je nástroj, ne náhrada za dovednosti." },
      { text: "AI může automatizovat opakující se úkoly a zvyšovat produktivitu.", isCorrect: true, feedback: "Správně! AI je mocný nástroj pro automatizaci a efektivitu." },
      { text: "AI je vždy přesné a nikdy nedělá chyby.", isCorrect: false, feedback: "AI může dělat chyby, je třeba kontrolovat výsledky." },
      { text: "AI je zdarma pro všechny.", isCorrect: false, feedback: "Některé AI nástroje jsou placené." }
    ],
    hint: "Jde o automatizaci a zvýšení produktivity."
  },
  {
    id: 10,
    question: "Jaká klávesová zkratka se používá pro zavření okna aplikace na Macu?",
    options: [
      { text: "CMD + W", isCorrect: true, feedback: "Správně! CMD + W zavře okno (ne aplikaci)." },
      { text: "CMD + Q", isCorrect: false, feedback: "To ukončí celou aplikaci." },
      { text: "CMD + H", isCorrect: false, feedback: "To skryje okno aplikace." },
      { text: "CMD + M", isCorrect: false, feedback: "To minimalizuje okno." }
    ],
    hint: "Je to kombinace CMD a písmena W."
  },
  {
    id: 11,
    question: "Co je hlavní výhoda používání tabulek v prohlížeči?",
    options: [
      { text: "Tabulky zrychlují prohlížeč.", isCorrect: false, feedback: "Tabulky neovlivňují rychlost prohlížeče." },
      { text: "Umožňují organizovat a spravovat více otevřených stránek efektivně.", isCorrect: true, feedback: "Přesně! Tabulky jsou klíčové pro efektivní práci s více stránkami." },
      { text: "Tabulky zabraňují virům.", isCorrect: false, feedback: "Tabulky nesouvisí s bezpečností." },
      { text: "Tabulky šetří baterii.", isCorrect: false, feedback: "Tabulky nešetří baterii." }
    ],
    hint: "Jde o organizaci a správu více otevřených stránek."
  },
  {
    id: 12,
    question: "Proč je důležité mít dobrý systém zálohování?",
    options: [
      { text: "Aby počítač běžel rychleji.", isCorrect: false, feedback: "Zálohování neovlivňuje rychlost." },
      { text: "Aby byla data chráněna před ztrátou v případě selhání hardwaru nebo chyb.", isCorrect: true, feedback: "Správně! Zálohování je pojistka proti ztrátě dat." },
      { text: "Aby se soubory automaticky organizovaly.", isCorrect: false, feedback: "Zálohování neorganizuje soubory." },
      { text: "Aby se počítač nemohl nakazit virem.", isCorrect: false, feedback: "Zálohování nechrání před viry." }
    ],
    hint: "Jde o ochranu dat před ztrátou."
  },
  {
    id: 13,
    question: "Jaká klávesová zkratka se používá pro kopírování textu nebo souboru?",
    options: [
      { text: "CMD + C", isCorrect: true, feedback: "Správně! CMD + C kopíruje." },
      { text: "CMD + V", isCorrect: false, feedback: "To je pro vložení." },
      { text: "CMD + X", isCorrect: false, feedback: "To je pro vyjmutí (cut)." },
      { text: "CMD + Z", isCorrect: false, feedback: "To je pro zpět (undo)." }
    ],
    hint: "Je to velmi běžná zkratka začínající na C."
  },
  {
    id: 14,
    question: "Co je hlavní výhoda používání Apple ekosystému?",
    options: [
      { text: "Všechny Apple produkty jsou zdarma.", isCorrect: false, feedback: "Apple produkty nejsou zdarma." },
      { text: "Seamless integrace mezi zařízeními umožňuje plynulou práci napříč zařízeními.", isCorrect: true, feedback: "Přesně! Apple ekosystém umožňuje plynulou práci mezi zařízeními." },
      { text: "Apple produkty jsou vždy nejrychlejší.", isCorrect: false, feedback: "Rychlost závisí na konkrétním modelu." },
      { text: "Apple produkty nemají žádné chyby.", isCorrect: false, feedback: "Všechny produkty mohou mít chyby." }
    ],
    hint: "Jde o integraci a plynulou práci mezi zařízeními."
  },
  {
    id: 15,
    question: "Proč je důležité umět efektivně pracovat s emailem?",
    options: [
      { text: "Email je jediný způsob komunikace.", isCorrect: false, feedback: "Existují i jiné způsoby komunikace." },
      { text: "Email je klíčový nástroj pro komunikaci a produktivitu v moderní práci.", isCorrect: true, feedback: "Správně! Email je základní nástroj pro komunikaci a produktivitu." },
      { text: "Email je vždy rychlejší než telefon.", isCorrect: false, feedback: "Není to vždy pravda." },
      { text: "Email je zdarma pro všechny.", isCorrect: false, feedback: "Některé emailové služby jsou placené." }
    ],
    hint: "Jde o komunikaci a produktivitu."
  },
  {
    id: 16,
    question: "Jaká klávesová zkratka se používá pro vložení textu nebo souboru?",
    options: [
      { text: "CMD + V", isCorrect: true, feedback: "Správně! CMD + V vloží zkopírovaný obsah." },
      { text: "CMD + C", isCorrect: false, feedback: "To je pro kopírování." },
      { text: "CMD + X", isCorrect: false, feedback: "To je pro vyjmutí." },
      { text: "CMD + P", isCorrect: false, feedback: "To je pro tisk." }
    ],
    hint: "Je to velmi běžná zkratka začínající na V."
  },
  {
    id: 17,
    question: "Co je hlavní výhoda používání klávesových zkratek pro přepínání mezi aplikacemi?",
    options: [
      { text: "Aplikace běží rychleji.", isCorrect: false, feedback: "Zkratky neovlivňují rychlost aplikací." },
      { text: "Rychlé přepínání mezi aplikacemi zvyšuje produktivitu a efektivitu práce.", isCorrect: true, feedback: "Přesně! Rychlé přepínání je klíčové pro produktivitu." },
      { text: "Aplikace se automaticky ukládají.", isCorrect: false, feedback: "Zkratky neukládají aplikace." },
      { text: "Aplikace se nemohou zaseknout.", isCorrect: false, feedback: "Zkratky nezabrání zaseknutí." }
    ],
    hint: "Jde o rychlost a produktivitu při přepínání mezi úkoly."
  },
  {
    id: 18,
    question: "Jaká klávesová zkratka se používá pro přepínání mezi otevřenými aplikacemi na Macu?",
    options: [
      { text: "CMD + Tab", isCorrect: true, feedback: "Správně! CMD + Tab přepíná mezi aplikacemi." },
      { text: "CMD + Shift + Tab", isCorrect: false, feedback: "To přepíná zpět mezi aplikacemi." },
      { text: "CMD + Option + Tab", isCorrect: false, feedback: "Tato kombinace nefunguje pro přepínání." },
      { text: "CMD + Space", isCorrect: false, feedback: "To otevře Spotlight vyhledávání." }
    ],
    hint: "Je to kombinace CMD a Tab."
  },
  {
    id: 19,
    question: "Proč je důležité mít dobrý systém organizace souborů?",
    options: [
      { text: "Aby počítač měl více místa.", isCorrect: false, feedback: "Organizace nezvýší kapacitu úložiště." },
      { text: "Aby bylo možné rychle najít soubory a udržet přehled, což šetří čas a zvyšuje produktivitu.", isCorrect: true, feedback: "Správně! Organizace šetří čas a zvyšuje produktivitu." },
      { text: "Aby se soubory automaticky zálohovaly.", isCorrect: false, feedback: "Organizace nezajišťuje zálohování." },
      { text: "Aby se soubory nemohly ztratit.", isCorrect: false, feedback: "Organizace pomáhá, ale nezabrání ztrátě." }
    ],
    hint: "Jde o rychlé nalezení a efektivitu práce."
  },
  {
    id: 20,
    question: "Co je hlavní cíl Power User přístupu k počítači?",
    options: [
      { text: "Používat co nejvíce aplikací najednou.", isCorrect: false, feedback: "Není to o množství aplikací." },
      { text: "Maximalizovat produktivitu, efektivitu a kontrolu nad počítačem pomocí pokročilých technik a nástrojů.", isCorrect: true, feedback: "Přesně! Power User přístup je o maximalizaci produktivity a efektivity." },
      { text: "Používat pouze nejnovější software.", isCorrect: false, feedback: "Není to o novosti softwaru." },
      { text: "Mít nejdražší počítač.", isCorrect: false, feedback: "Není to o ceně hardwaru." }
    ],
    hint: "Jde o produktivitu, efektivitu a kontrolu."
  }
];


