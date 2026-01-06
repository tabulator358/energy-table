export default function NumbersSection() {
  return (
    <section id="numbers" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Apple Numbers</h2>
      
      <div className="space-y-8">
        {/* Motivace */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Motivace</h3>
          <div className="space-y-3 text-lg text-gray-700">
            <p>
              <strong>Tabulky jsou jazyk moderního businessu!</strong> Nejde bez toho kvalitně přemýšlet! Kdokoli dělá nějaká podstatnější rozhodnutí, musí jim rozumět a být schopný s nimi samostatně pracovat.
            </p>
            <p>
              Kdo je schopný jenom číst výsledky, ale nedokáže rozpadnout celé workflow dané tabulky má obrovskou nevýhodu.
            </p>
            <p>
              <strong>Technologická gramotnost je klíč</strong> a u dobrého pochopení tabulek ta gramotnost začíná.
            </p>
            <p>
              <strong>Zásadní je vaše schopnost přemýšlet včetně tabulkového přemýšlení</strong>
            </p>
          </div>
        </div>

        {/* Postup */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Postup</h3>
          <ol className="space-y-2 text-lg text-gray-700 list-decimal list-inside ml-4 mb-4">
            <li>Je to co řeším řešitelné pomocí tabulek?</li>
            <li>Prostě to za každou cenu implementovat a dělat chyby, ale najít si tak samostatnost, rozvinout vlastní schopnosti.</li>
            <li>Používejte Gemini, Google, YouTube jako zdroje</li>
          </ol>
          <p className="text-lg text-gray-700 italic">
            To smutné na tom je, že 1/ učení nikoho nebaví (možná ze zpětného pohledu) a 2/ že vás to nenaučím, musíte se to naučit sami...
          </p>
          <p className="text-lg text-gray-700 mt-4">
            Jen vám ukážu pár funkcí. Pár testovacích sheetů.
          </p>
          <p className="text-lg text-gray-700 mt-4">
            I pro pokročilejší programy které si budete generovat s AI je dobré mít "tabulkové myšlení".
          </p>
        </div>

        {/* Historie */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Historie tabulek a business inteligence + budoucnost</h3>
          <div className="space-y-4 text-lg text-gray-700">
            <div>
              <p className="font-semibold mb-2">VisiCalc (1979):</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>otec tabulkových procesorů</li>
                <li>pro Apple II</li>
                <li>tento program změnil počítače z hraček pro nadšence na pracovní nástroje pro firmy</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">Excel – jeden z mnoha:</p>
              <p>Původně exkluzivně pro Apple 30. září 1985 (na 2 roky)</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Aplikace Apple Numbers:</p>
              <p>Byla poprvé představena 7. srpna 2007. Steve Jobs při představení: tabulkové procesory se za 20 let prakticky nezměnily a Numbers je tu pro lidi, kteří chtějí vytvářet krásné dokumenty, ne jen počítat.</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Google Sheets:</p>
              <p>Celkem dost good protože Google je dobrá firma. Google Sheets byly spuštěny 6. června 2006. Původně se jmenovaly Google Labs Spreadsheets a byly uvolněny jako omezený test pro malé množství uživatelů.</p>
            </div>
          </div>
        </div>

        {/* Krása */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Krása</h3>
          <div className="space-y-3 text-lg text-gray-700">
            <p>
              <strong>Numbers vznikly aby byly na rozdíl od Excelu krásné!!</strong> → tak to nekažte pls
            </p>
            <p>
              Pokud chcete hezký Excel, udělejte ho v Numbers a pak exportujte.
            </p>
          </div>
        </div>

        {/* Klávesové zkratky */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Klávesové zkratky</h3>
          <p className="text-lg text-gray-700 mb-4">
            Tady začíná každý "power user"
          </p>
          <div className="bg-gray-50 rounded-lg p-6">
            <dl className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">Option + Enter</dt>
                <dd className="text-gray-700">(nebo šipky) – píšete do buňky</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Shift + V</dt>
                <dd className="text-gray-700">Vložit pouze hodnoty</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Option + V</dt>
                <dd className="text-gray-700">Vložit pouze formátování</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + A</dt>
                <dd className="text-gray-700">Vybrat vše</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + šipky</dt>
                <dd className="text-gray-700">Přesun na konec dat</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Shift + šipky</dt>
                <dd className="text-gray-700">Vybrat do konce dat</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Option + Delete</dt>
                <dd className="text-gray-700">Zmaže řádek</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + N</dt>
                <dd className="text-gray-700">Nový dokument</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + O</dt>
                <dd className="text-gray-700">Otevřít dokument</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start">
                <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + F</dt>
                <dd className="text-gray-700">Hledat</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Zásady formátování */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Zásady formátování</h3>
          <p className="text-lg text-gray-700 mb-3 italic">Vlastně klíčové</p>
          <ul className="space-y-2 text-lg text-gray-700 list-disc list-inside ml-4">
            <li>Co jsou header a co nejsou</li>
            <li>Co je klíč a co hodnota – rozlišovat a nemíchat a dávat věci tak, ať jdou filtrovat</li>
            <li>Datové typy správně</li>
            <li>Oddělovače tisíců</li>
            <li>Za mě lepší dávat číslo než měnu</li>
          </ul>
          <p className="text-lg text-gray-700 mt-4">
            <strong>Podmíněné formátování</strong>
          </p>
        </div>

        {/* Zásadní funkce */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Zásadní funkce</h3>
          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">SUM(hodnoty)</p>
              <p className="text-gray-700">Sečte vybrané buňky. Tip: Často stačí označit buňky a podívat se do dolní lišty okna, kde se součet ukazuje automaticky.</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">AVERAGE(hodnoty)</p>
              <p className="text-gray-700">Vypočítá aritmetický průměr.</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">SUBTOTAL</p>
              <p className="text-gray-700">Užitečné, pokud používáte filtry – sečte/zprůměruje jen viditelné řádky (ty skryté filtrem ignoruje)</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">IF(podmínka, ano, ne)</p>
              <p className="text-gray-700">Základní logika. Příklad: IF(A1{'>'}10, "Velké", "Malé").</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">Identifikátory řádků</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">SUMIFS</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">VLOOKUP</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">XLOOKUP</p>
              <p className="text-gray-700">Moderní a mnohem lepší náhrada za starý VLOOKUP. Umožňuje hledat hodnotu v jednom sloupci a vrátit výsledek z jiného, aniž by musely být sloupce v určitém pořadí.</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">Power – Mocnina</p>
              <p className="text-gray-700">Zásadní výpočet úroků a složené úročení</p>
            </div>
            <div>
              <p className="font-mono font-bold text-gray-900 mb-2">IRR - vnitřní výnos</p>
              <p className="text-gray-700">Zásadní pro plánování projektů</p>
            </div>
          </div>
        </div>

        {/* Testovací soubor */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Testovací soubor</h3>
          <p className="text-lg text-gray-700 mb-4">
            Stáhněte si a projděte úkoly v něm
          </p>
          <a
            href="/game.numbers"
            download="game.numbers"
            className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Stáhnout game.numbers
          </a>
        </div>
      </div>
    </section>
  );
}
