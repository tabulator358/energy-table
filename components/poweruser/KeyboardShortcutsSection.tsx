export default function KeyboardShortcutsSection() {
  return (
    <section id="klavesove-zkratky" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">5/ Klávesové zkratky</h2>
      
      <div className="space-y-4">
        <p className="text-lg text-gray-700 mb-6">
          Základ pokročilého používání čehokoli. 
        </p>
        <p className="text-lg text-gray-700 mb-6">
          Existují appky které umožní vytvářet nové zkratky
        </p>

        <div className="bg-gray-50 rounded-lg p-6">
          <dl className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[280px] mb-2 sm:mb-0">CMD + Mezerník</dt>
              <dd className="text-gray-700">Otevření Spotlightu – start všeho</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[280px] mb-2 sm:mb-0">CMD + Tab</dt>
              <dd className="text-gray-700">Přepínání mezi aplikacemi (základ)</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[280px] mb-2 sm:mb-0">CMD + ~</dt>
              <dd className="text-gray-700">Přepínání mezi okny stejné aplikace (např. dvě okna Finderu)</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[280px] mb-2 sm:mb-0">CMD + Option + Esc</dt>
              <dd className="text-gray-700">Vynucené ukončení (když se něco sekne)</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[280px] mb-2 sm:mb-0">Option + Shift + Volume</dt>
              <dd className="text-gray-700">Mění hlasitost po jemných kouscích (ne po celých kostičkách)</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[280px] mb-2 sm:mb-0">CMD + ,</dt>
              <dd className="text-gray-700">Nastavení aplikace</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

