export interface QuizOption {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  hint: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Jaká je základní jednotka, kterou najdete na faktuře za elektřinu a která vyjadřuje množství spotřebované energie?",
    options: [
      { text: "Kilowatt (kW)", isCorrect: false, feedback: "Kilowatt vyjadřuje okamžitý výkon (příkon), nikoliv množství spotřebované energie v čase." },
      { text: "Kilowatthodina (kWh)", isCorrect: true, feedback: "Správně. Je to jednotka energie, která odpovídá práci stroje s výkonem 1000 W po dobu jedné hodiny." },
      { text: "Joule (J)", isCorrect: false, feedback: "Ačkoli je Joule základní jednotkou energie ve fyzice, na fakturách se nepoužívá." },
      { text: "Volt (V)", isCorrect: false, feedback: "Volt je jednotka elektrického napětí, nikoliv energie." }
    ],
    hint: "Hledejte jednotku, která v sobě zahrnuje i časový údaj (hodinu)."
  },
  {
    id: 2,
    question: "Co vyjadřuje pojem \"příkon\" spotřebiče?",
    options: [
      { text: "Celkovou dobu, po kterou spotřebič běžel.", isCorrect: false, feedback: "To je čas provozu, nikoliv příkon." },
      { text: "Množství energie, které spotřebič odebere ze sítě za jednotku času.", isCorrect: true, feedback: "Přesně tak. Udává se ve Wattech (W) a říká nám, jak \"rychle\" spotřebič žere energii." },
      { text: "Napětí, které je potřeba k provozu.", isCorrect: false, feedback: "Napětí (Volty) je vlastnost sítě, ne vyjádření spotřeby." },
      { text: "Teplotu, na kterou se spotřebič zahřeje.", isCorrect: false, feedback: "Teplo může být vedlejším produktem, ale není to definice příkonu." }
    ],
    hint: "Je to údaj ve Wattech, který najdete na štítku každého zařízení."
  },
  {
    id: 3,
    question: "Kolik energie spotřebuje fén s příkonem 2000 W, pokud běží naplno po dobu 30 minut?",
    options: [
      { text: "2 kWh", isCorrect: false, feedback: "To by musel běžet celou hodinu." },
      { text: "1 kWh", isCorrect: true, feedback: "Správně. 2000 W = 2 kW. Za půl hodiny je to 2 * 0,5 = 1 kWh." },
      { text: "0,5 kWh", isCorrect: false, feedback: "To by odpovídalo běhu pouze 15 minut." },
      { text: "60 kWh", isCorrect: false, feedback: "Tento výpočet je chybný." }
    ],
    hint: "Převeďte Watty na Kilowatty a minuty na hodiny, pak vynásobte."
  },
  {
    id: 4,
    question: "Který z následujících úkonů spotřebuje energeticky nejvíce (přibližně 1 kWh)?",
    options: [
      { text: "Nabití 100 mobilních telefonů.", isCorrect: true, feedback: "Správně. Nabití jednoho mobilu je cca 0,01 kWh, tedy 100 mobilů dá dohromady 1 kWh." },
      { text: "Uvaření 1 litru vody v rychlovarné konvici.", isCorrect: false, feedback: "To spotřebuje jen cca 0,1 kWh." },
      { text: "Svícení LED žárovkou (10 W) po dobu 5 hodin.", isCorrect: false, feedback: "To je pouze 0,05 kWh." },
      { text: "Práce na notebooku po dobu 1 hodiny.", isCorrect: false, feedback: "Notebook bere cca 0,03–0,05 kWh za hodinu." }
    ],
    hint: "Přemýšlejte o tom, že 1 kWh je poměrně velké množství energie pro malou elektroniku."
  },
  {
    id: 5,
    question: "Jaký je hlavní rozdíl mezi tarifem D02d a D25d?",
    options: [
      { text: "D02d je pro firmy, D25d pro domácnosti.", isCorrect: false, feedback: "Oba tarify začínající písmenem D jsou pro domácnosti." },
      { text: "D02d má pouze vysoký tarif (VT), zatímco D25d má i nízký tarif (NT) pro bojler.", isCorrect: true, feedback: "Přesně. D25d umožňuje levnější elektřinu po dobu 8 hodin denně pro ohřev vody." },
      { text: "D25d je určen výhradně pro nabíjení elektromobilů.", isCorrect: false, feedback: "Pro elektromobily je spíše tarif D27d." },
      { text: "V tarifu D02d je elektřina vždy levnější než v D25d.", isCorrect: false, feedback: "Naopak, D02d má obvykle dražší distribuci, protože nemá NT." }
    ],
    hint: "Jeden z tarifů je 'jednotarifní' a druhý 'dvoutarifní' určený pro ohřev vody."
  },
  {
    id: 6,
    question: "Proč je finančně nevýhodné topit přímotopem, pokud máte sazbu D01d nebo D02d?",
    options: [
      { text: "Protože přímotopy v této sazbě technicky nefungují.", isCorrect: false, feedback: "Fungují, ale stojí to majlant." },
      { text: "Protože platíte vysokou cenu za distribuci a silovou elektřinu po celých 24 hodin.", isCorrect: true, feedback: "Ano. Tyto sazby nemají 'noční proud' (NT), takže každá kWh na topení je extrémně drahá." },
      { text: "Protože tyto sazby mají příliš slabý jistič.", isCorrect: false, feedback: "Jistič s tím přímo nesouvisí, jde o cenu za kWh." },
      { text: "Protože stát zakazuje topení v těchto sazbách.", isCorrect: false, feedback: "Nezakazuje, jen je to ekonomický nesmysl." }
    ],
    hint: "Zaměřte se na cenu za kWh ve vysokém tarifu."
  },
  {
    id: 7,
    question: "Kolik přibližně ušetříte energie při vaření vody v hrnci, když použijete pokličku?",
    options: [
      { text: "Zanedbatelné množství (do 5 %).", isCorrect: false, feedback: "Rozdíl je mnohem výraznější." },
      { text: "Až 70 % (až 4x méně energie).", isCorrect: true, feedback: "Správně. Poklička zabrání úniku páry (skupenského tepla), což je největší ztráta." },
      { text: "Žádnou, poklička jen urychlí čas, ale spotřeba je stejná.", isCorrect: false, feedback: "Kratší čas vaření při stejném výkonu znamená nižší spotřebu energie." },
      { text: "Pouze pokud vaříte na plynu, na indukci to neplatí.", isCorrect: false, feedback: "Fyzika úniku tepla platí pro všechny typy ohřevu." }
    ],
    hint: "Únik páry odnáší obrovské množství tepla pryč z hrnce."
  },
  {
    id: 8,
    question: "Co znamená zkratka 'Standby' režim u elektroniky?",
    options: [
      { text: "Zařízení je zcela vypnuté a neodebírá žádný proud.", isCorrect: false, feedback: "Pokud svítí dioda, odebírá proud." },
      { text: "Pohotovostní režim, kdy zařízení 'spí', ale stále odebírá malé množství energie.", isCorrect: true, feedback: "Ano. U starších zařízení to může být i desítky kWh ročně." },
      { text: "Režim maximálního výkonu.", isCorrect: false, feedback: "Standby je naopak klidový stav." },
      { text: "Bezdrátové nabíjení.", isCorrect: false, feedback: "Nesouvisí s nabíjením." }
    ],
    hint: "Často je indikován svítící červenou diodou na televizoru."
  },
  {
    id: 9,
    question: "Které opatření v koupelně uspoří nejvíce peněz za ohřev vody?",
    options: [
      { text: "Výměna vany za sprchování (krátké, do 5 min).", isCorrect: true, feedback: "Ano. Plná vana má cca 150 litrů, sprcha cca 30-50 litrů. Úspora je trojnásobná." },
      { text: "Zhasínání světla v koupelně.", isCorrect: false, feedback: "Světlo žere minimum oproti ohřevu vody." },
      { text: "Používání studené vody na čištění zubů.", isCorrect: false, feedback: "To pomůže, ale objem vody je malý oproti koupání." },
      { text: "Vypínání pračky ze zásuvky.", isCorrect: false, feedback: "Řeší jen standby, nikoliv ohřev vody." }
    ],
    hint: "Ohřev vody je po topení druhý největší žrout energie v domácnosti."
  },
  {
    id: 10,
    question: "Jaký je doporučený způsob větrání v zimě pro minimalizaci tepelných ztrát?",
    options: [
      { text: "Mít celou noc otevřenou ventilačku.", isCorrect: false, feedback: "Toto ochlazuje stěny a výměna vzduchu je pomalá. Velká ztráta tepla." },
      { text: "Krátce a intenzivně (otevřít okno dokořán na 5 minut).", isCorrect: true, feedback: "Správně. Vzduch se vymění rychle, ale stěny a nábytek nestihnou vychladnout." },
      { text: "Nevětrat vůbec.", isCorrect: false, feedback: "To vede k plísním a špatnému vzduchu." },
      { text: "Větrat jenom do jiné místnosti.", isCorrect: false, feedback: "To nevymění vzduch za čerstvý." }
    ],
    hint: "Cílem je vyměnit vzduch, ale nenechat vychladnout zdi."
  },
  {
    id: 11,
    question: "O kolik procent (přibližně) klesne spotřeba energie na vytápění, když snížíte teplotu v místnosti o 1 °C?",
    options: [
      { text: "O 1 %", isCorrect: false, feedback: "To je příliš málo." },
      { text: "O 6 %", isCorrect: true, feedback: "Správně. Uvádí se hodnota kolem 6 % úspory nákladů za každý stupeň dolů." },
      { text: "O 20 %", isCorrect: false, feedback: "To je přehnané pro pouhý jeden stupeň." },
      { text: "O nic.", isCorrect: false, feedback: "Kotel spíná méně často, úspora je reálná." }
    ],
    hint: "Není to málo, ale ani desítky procent. Je to zhruba 'půl desítky'."
  },
  {
    id: 12,
    question: "Co je to perlátor a jak šetří peníze?",
    options: [
      { text: "Zařízení na filtraci vody.", isCorrect: false, feedback: "To by byl změkčovač vody." },
      { text: "Koncovka baterie, která mísí vodu se vzduchem a snižuje průtok.", isCorrect: true, feedback: "Ano. Umožňuje umýt si ruce stejně kvalitně při poloviční spotřebě vody." },
      { text: "Typ úsporné žárovky.", isCorrect: false, feedback: "Perlátor se týká vody, ne světla." },
      { text: "Izolace trubek.", isCorrect: false, feedback: "To je mirelon." }
    ],
    hint: "Montuje se na konec vodovodního kohoutku a dělá 'bublinky'."
  },
  {
    id: 13,
    question: "Pokud máte bojler, jaká teplota ohřevu je ideální kompromis mezi úsporou a hygienou?",
    options: [
      { text: "90 °C", isCorrect: false, feedback: "Zbytečně vysoké ztráty a tvorba vodního kamene." },
      { text: "50–55 °C", isCorrect: true, feedback: "Správně. Dostatečné pro mytí, minimalizuje vodní kámen a tepelné ztráty." },
      { text: "30 °C", isCorrect: false, feedback: "Příliš málo, riziko množení bakterií (Legionella)." },
      { text: "100 °C", isCorrect: false, feedback: "Voda by vřela, nebezpečné." }
    ],
    hint: "Příliš horká voda zvyšuje tvorbu vodního kamene, příliš studená je zdravotním rizikem."
  },
  {
    id: 14,
    question: "Který typ ohřevu jídla má nejvyšší účinnost (nejmenší ztráty energie)?",
    options: [
      { text: "Plynový sporák", isCorrect: false, feedback: "Velká část tepla uniká kolem hrnce." },
      { text: "Sklokeramická deska", isCorrect: false, feedback: "Deska se musí nahřát a má setrvačnost." },
      { text: "Indukční deska", isCorrect: true, feedback: "Správně. Indukce zahřívá přímo dno hrnce, ztráty jsou minimální." },
      { text: "Otevřený oheň", isCorrect: false, feedback: "Nejméně efektivní způsob." }
    ],
    hint: "Tato technologie funguje na principu magnetismu a deska zůstává relativně chladná."
  },
  {
    id: 15,
    question: "Co znamená u tarifu 'Stálý plat za rezervovaný příkon'?",
    options: [
      { text: "Platba za skutečně spotřebovanou elektřinu.", isCorrect: false, feedback: "To je platba za silovou elektřinu/distribuci." },
      { text: "Paušální poplatek za velikost vašeho hlavního jističe.", isCorrect: true, feedback: "Ano. Platíte za to, že distributor pro vás 'drží místo' v síti." },
      { text: "Poplatek za výměnu elektroměru.", isCorrect: false, feedback: "Výměna je jednorázová." },
      { text: "Daň z elektřiny.", isCorrect: false, feedback: "Daň se platí podle spotřeby." }
    ],
    hint: "Tuto částku platíte každý měsíc fixně, závisí na tom, jak 'silný' proud můžete doma odebírat."
  },
  {
    id: 16,
    question: "Jaký vliv má vrstva námrazy v mrazáku na spotřebu?",
    options: [
      { text: "Žádný, led chladí.", isCorrect: false, feedback: "Rozšířený mýtus." },
      { text: "Zvyšuje spotřebu, protože funguje jako tepelná izolace výparníku.", isCorrect: true, feedback: "Správně. Kompresor musí běžet déle, aby 'prochladil' přes vrstvu ledu." },
      { text: "Snižuje spotřebu, protože zmenšuje objem vzduchu.", isCorrect: false, feedback: "Sice zmenšuje objem, ale neefektivita chlazení převažuje." },
      { text: "Námraza spotřebu snižuje, ale ničí potraviny.", isCorrect: false, feedback: "Spotřebu zvyšuje." }
    ],
    hint: "Led nevede teplo tak dobře jako kov."
  },
  {
    id: 17,
    question: "Který spotřebič typicky běží v domácnosti 'neviditelně' 24/7 a má stálý odběr?",
    options: [
      { text: "Vysavač", isCorrect: false, feedback: "Používá se jen nárazově." },
      { text: "Wi-Fi router / Modem", isCorrect: true, feedback: "Správně. I když má malý příkon, běží 8760 hodin ročně." },
      { text: "Mikrovlnka", isCorrect: false, feedback: "Běží jen při ohřevu." },
      { text: "Fén", isCorrect: false, feedback: "Používá se krátce." }
    ],
    hint: "Je to krabička, která vám zajišťuje internet."
  },
  {
    id: 18,
    question: "Proč není dobrý nápad zakrývat radiátor dlouhými závěsy?",
    options: [
      { text: "Z estetických důvodů.", isCorrect: false, feedback: "Hlavní je fyzika." },
      { text: "Brání to cirkulaci tepla do místnosti a teplo uniká oknem/zdí ven.", isCorrect: true, feedback: "Přesně tak. Teplo se 'hromadí' za závěsem a ohřívá zeď místo vzduchu v pokoji." },
      { text: "Radiátor by mohl vybuchnout.", isCorrect: false, feedback: "To se nestane." },
      { text: "Závěsy by mohly začít hořet.", isCorrect: false, feedback: "U vodního topení to nehrozí." }
    ],
    hint: "Teplo se musí šířit prouděním vzduchu, překážka tomu brání."
  },
  {
    id: 19,
    question: "Jaký program myčky je obvykle nejúspornější?",
    options: [
      { text: "Rychlý program (30 minut).", isCorrect: false, feedback: "Musí vodu ohřát rychle a na vysokou teplotu = vysoká spotřeba." },
      { text: "ECO program (trvá dlouho).", isCorrect: true, feedback: "Správně. Delší čas umožňuje 'odmočení' při nižší teplotě vody." },
      { text: "Program na hrnce (70 °C).", isCorrect: false, feedback: "Nejvyšší teplota = nejvyšší spotřeba." },
      { text: "Předmytí.", isCorrect: false, feedback: "To je jen oplach." }
    ],
    hint: "Čas je v myčce náhradou za teplotu. Hledejte program, který trvá nejdéle."
  },
  {
    id: 20,
    question: "Co je to 'poplatek za POZE' na faktuře?",
    options: [
      { text: "Pokuta za překročení spotřeby.", isCorrect: false, feedback: "Není to pokuta." },
      { text: "Příspěvek na podporované zdroje energie (OZE).", isCorrect: true, feedback: "Ano. Jde o dotaci pro solární a větrné elektrárny." },
      { text: "Poplatek za odvoz popela.", isCorrect: false, feedback: "To se týká uhlí." },
      { text: "Pojištění proti výpadku proudu.", isCorrect: false, feedback: "Není to pojištění." }
    ],
    hint: "Souvisí to s 'zelenou' energií."
  },
  {
    id: 21,
    question: "Porovnejte spotřebu: Herní PC (300 W) vs. Notebook (100 W). Kolik ušetříte za 1000 hodin hraní (cca rok) při ceně 6 Kč/kWh, když zvolíte notebook?",
    options: [
      { text: "Nic, obojí žere stejně.", isCorrect: false, feedback: "Příkon je rozdílný." },
      { text: "1200 Kč", isCorrect: true, feedback: "Rozdíl 200 W = 0,2 kW. 0,2 * 1000 = 200 kWh. 200 * 6 = 1200 Kč." },
      { text: "6000 Kč", isCorrect: false, feedback: "To by byl rozdíl 1000 W." },
      { text: "120 Kč", isCorrect: false, feedback: "Chyba v řádech." }
    ],
    hint: "Spočítejte rozdíl ve wattech, převeďte na kW, vynásobte hodinami a cenou."
  },
  {
    id: 22,
    question: "Které roční období je z hlediska spotřeby energie v domácnosti nejkritičtější?",
    options: [
      { text: "Léto (klimatizace).", isCorrect: false, feedback: "V ČR je vytápění v zimě stále náročnější." },
      { text: "Zima (prosinec/leden).", isCorrect: true, feedback: "Ano. Topí se, svítí se déle, více se vaří." },
      { text: "Jaro a podzim jsou nastejno.", isCorrect: false, feedback: "Spotřeba je v přechodných obdobích nižší." },
      { text: "Spotřeba je celý rok konstantní.", isCorrect: false, feedback: "To neplatí v našem podnebném pásu." }
    ],
    hint: "Kdy běží topení a kdy je nejméně denního světla?"
  },
  {
    id: 23,
    question: "Máte-li sazbu D25d, kdy byste měli zapínat pračku a myčku?",
    options: [
      { text: "Kdykoliv, cena je stejná.", isCorrect: false, feedback: "D25d je dvoutarifní sazba." },
      { text: "V době platnosti nízkého tarifu (NT).", isCorrect: true, feedback: "Správně. V NT je cena za distribuci výrazně nižší." },
      { text: "V době vysokého tarifu (VT).", isCorrect: false, feedback: "To je nejdražší možný čas." },
      { text: "Vždy přesně v poledne.", isCorrect: false, feedback: "Časy NT se liší." }
    ],
    hint: "Hovorově se tomu říká 'noční proud'."
  },
  {
    id: 24,
    question: "Kolik tepla uniká z nezatepleného domu stěnami (fasádou)?",
    options: [
      { text: "Cca 5 %", isCorrect: false, feedback: "Stěny mají velkou plochu, únik je větší." },
      { text: "Cca 25-30 %", isCorrect: true, feedback: "Správně. Je to jedna z největších ploch úniku." },
      { text: "Cca 80 %", isCorrect: false, feedback: "To by musel být dům bez střechy." },
      { text: "Stěnami teplo neuniká.", isCorrect: false, feedback: "Zdivo bez izolace vede teplo velmi dobře." }
    ],
    hint: "Je to zhruba čtvrtina až třetina celkových ztrát."
  },
  {
    id: 25,
    question: "Proč je tepelné čerpadlo efektivnější než elektrokotel?",
    options: [
      { text: "Vyrábí teplo třením.", isCorrect: false, feedback: "Nesmysl." },
      { text: "Přečerpává teplo z okolí (vzduchu/země) dovnitř.", isCorrect: true, feedback: "Správně. Z 1 kWh elektřiny udělá 3 až 4 kWh tepla." },
      { text: "Používá speciální levnější elektřinu.", isCorrect: false, feedback: "Tarif je levnější, ale to nevysvětluje fyzikální efektivitu." },
      { text: "Spaluje okolní vzduch.", isCorrect: false, feedback: "Nespaluje, jen mu odebírá teplo." }
    ],
    hint: "Funguje jako obrácená lednička."
  },
  {
    id: 26,
    question: "Co znamená pojem 'energetický mix' ČR?",
    options: [
      { text: "Složení nápojů v kantýně ČEZu.", isCorrect: false, feedback: "Vtipné, ale ne." },
      { text: "Poměr různých zdrojů (jádro, uhlí, OZE), ze kterých se vyrábí elektřina.", isCorrect: true, feedback: "Správně. V ČR dominuje jádro a uhlí." },
      { text: "Mix různých tarifů v jedné domácnosti.", isCorrect: false, feedback: "Domácnost má obvykle jeden tarif." },
      { text: "Kombinace plynu a elektřiny.", isCorrect: false, feedback: "Ne, týká se to výroby elektřiny na úrovni státu." }
    ],
    hint: "Odkud se bere elektřina v zásuvce?"
  },
  {
    id: 27,
    question: "Který typ žárovky přemění na světlo nejméně energie (a zbytek na teplo)?",
    options: [
      { text: "LED žárovka", isCorrect: false, feedback: "Ta je nejúčinnější." },
      { text: "Klasická wolframová žárovka", isCorrect: true, feedback: "Správně. Účinnost je jen cca 5 %, zbytek je teplo." },
      { text: "Kompaktní zářivka", isCorrect: false, feedback: "Ta je účinnější než wolframová." },
      { text: "Halogenová žárovka", isCorrect: false, feedback: "Lepší než obyčejná, ale horší než LED." }
    ],
    hint: "Je to ta stará 'baňka', o kterou se snadno spálíte."
  },
  {
    id: 28,
    question: "Spotřeba TV: Plazma (300 W) vs. LED TV (50 W). Pokud běží 4 hodiny denně, jaký je rozdíl ve spotřebě za jeden den?",
    options: [
      { text: "1 kWh", isCorrect: true, feedback: "Správně. Rozdíl je 250 W. 250 * 4 = 1000 Wh = 1 kWh." },
      { text: "0,1 kWh", isCorrect: false, feedback: "Výpočet nesedí." },
      { text: "4 kWh", isCorrect: false, feedback: "To by byl rozdíl 1000 W." },
      { text: "Žádný.", isCorrect: false, feedback: "Technologie panelu má zásadní vliv." }
    ],
    hint: "Spočítejte ušetřené Watty (300 - 50) a vynásobte hodinami."
  },
  {
    id: 29,
    question: "Jak funguje termostatická hlavice na radiátoru?",
    options: [
      { text: "Jako vypínač On/Off ovládaný centrálou.", isCorrect: false, feedback: "To je pokojový termostat, hlavice reaguje lokálně." },
      { text: "Reaguje na teplotu okolního vzduchu - když je teplo, sama se přivře.", isCorrect: true, feedback: "Správně. Uvnitř je látka, která se teplem roztahuje a uzavírá ventil." },
      { text: "Měří teplotu vody v trubkách.", isCorrect: false, feedback: "Měří teplotu vzduchu v místnosti." },
      { text: "Funguje na časovač.", isCorrect: false, feedback: "Klasická hlavice časovač nemá." }
    ],
    hint: "Proč se radiátor sám vypne, když do pokoje svítí slunce?"
  },
  {
    id: 30,
    question: "Co je 'kobercový efekt' na pocitovou teplotu?",
    options: [
      { text: "Koberec izoluje podlahu, takže necítíte chlad od nohou.", isCorrect: true, feedback: "Správně. 'Nohy v teple' znamenají lepší tepelný komfort i při nižší teplotě vzduchu." },
      { text: "Koberec generuje teplo statickou elektřinou.", isCorrect: false, feedback: "To by bylo hezké, ale ne." },
      { text: "Koberec pohlcuje teplo.", isCorrect: false, feedback: "Naopak, snižuje odvod tepla do podlahy." },
      { text: "Je to jen designový prvek.", isCorrect: false, feedback: "Má velký vliv na subjektivní pocit tepla." }
    ],
    hint: "Když vás studí nohy od dlažby, máte pocit, že je v celé místnosti zima."
  },
  {
    id: 31,
    question: "Proč je důležité vědět, jak máte nastavený pokojový termostat a časovače?",
    options: [
      { text: "Protože se tím mění barva radiátorů.", isCorrect: false, feedback: "Nastavení termostatu neovlivňuje barvu radiátorů." },
      { text: "Protože špatně nastavený termostat může zbytečně topit nebo chladit, když to nepotřebujete.", isCorrect: true, feedback: "Správně. Bez kontroly nad nastavením platíte za energii, kterou nepotřebujete." },
      { text: "Protože bez toho termostat vůbec nefunguje.", isCorrect: false, feedback: "Termostat funguje i bez vaší pozornosti, ale často neefektivně." },
      { text: "Protože to vyžaduje výrobce kotle kvůli záruce.", isCorrect: false, feedback: "To není hlavní důvod, jde hlavně o vaši spotřebu." }
    ],
    hint: "Přemýšlejte o situacích, kdy doma nikdo není nebo všichni spí."
  },
  {
    id: 32,
    question: "Je vedro v bytě (uvnitř 27 °C, venku 34 °C). Co je z hlediska energie nejlepší udělat?",
    options: [
      { text: "Otevřít všechna okna dokořán a \"pořádně vyvětrat\".", isCorrect: false, feedback: "Tím pustíte dovnitř ještě teplejší vzduch, byt se dál přehřívá." },
      { text: "Zavřít okna, zatáhnout žaluzie a snížit nastavenou teplotu na termostatu/klimatizaci.", isCorrect: true, feedback: "Správně. Cílem je nepouštět dovnitř horko a nechat regulaci pracovat efektivně." },
      { text: "Zapnout troubu a doufat, že teplo uteče komínem.", isCorrect: false, feedback: "Trouba jen přidá další teplo do bytu." },
      { text: "Vypnout termostat a čekat, až se byt sám ochladí.", isCorrect: false, feedback: "Bez stínění a řízeného chlazení bude byt horký ještě dlouho." }
    ],
    hint: "Zeptejte se sami sebe: odkud přichází teplo a jak ho nejlépe zastavit."
  }
];

