"use client";

import { fixedTariffs, volatileTariffs, priceComponents, tariffComparison } from "@/data/energyData";

export default function PricingSection() {
  return (
    <section className="bg-white p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">4/ Ceny energie EZ</h2>
      
      <div className="space-y-8">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-gray-700 mb-2">
            <strong>Užitečné odkazy:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 text-blue-600">
            <li><a href="https://srovnavac.eru.gov.cz" target="_blank" rel="noopener noreferrer" className="hover:underline">https://srovnavac.eru.gov.cz</a> → pomůže najít nejlevnější nabídku</li>
            <li><a href="https://www.pre.cz/cs/domacnosti/elektrina/prehled-produktu/aktualni/" target="_blank" rel="noopener noreferrer" className="hover:underline">https://www.pre.cz/cs/domacnosti/elektrina/prehled-produktu/aktualni/</a> → referenční cenníky</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Tarify</h3>
          <p className="text-gray-700 mb-4">
            VV / VN → funguje úplně jinak a do toho nebudeme zabrušovat<br />
            C - companies → teoreticky i BNB, ale toleruje se i D<br />
            D - domácnosti
          </p>
          <p className="text-gray-600 text-sm mb-4">
            • Cena silové elektřiny bývá pro firmy (C) často o něco vyšší (dodavatelé si účtují rizikovou přirážku).<br />
            • Regulované ceny jsou pro firmy (C) také často mírně vyšší. Stálý plat (za jistič): U podnikatelských tarifů (C) bývá měsíční paušál za jistič často vyšší než u domácností.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Fixní tarify</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-900 text-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Domácnost (D)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Firma (C)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Využití</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Časy (VT / NT)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Cena distribuce (cca)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Požadavky</th>
                </tr>
              </thead>
              <tbody>
                {fixedTariffs.map((tariff, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                    <td className="border-2 border-gray-300 py-3 px-4 font-medium text-gray-900">{tariff.household}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 text-gray-700">{tariff.company}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 text-gray-700">{tariff.usage}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 whitespace-pre-line text-gray-700">{tariff.times}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 whitespace-pre-line text-gray-700">{tariff.distributionPrice}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 text-gray-700">{tariff.requirements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Volatilní tarify</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-900 text-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Domácnost (D)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Firma (C)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Využití</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Časy (VT / NT)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Cena distribuce (cca)</th>
                  <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Požadavky</th>
                </tr>
              </thead>
              <tbody>
                {volatileTariffs.map((tariff, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                    <td className="border-2 border-gray-300 py-3 px-4 font-medium text-gray-900">{tariff.household}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 whitespace-pre-line text-gray-700">{tariff.company}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 text-gray-700">{tariff.usage}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 whitespace-pre-line text-gray-700">{tariff.times}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 whitespace-pre-line text-gray-700">{tariff.distributionPrice}</td>
                    <td className="border-2 border-gray-300 py-3 px-4 text-gray-700">{tariff.requirements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Jak se skládá cena elektřiny</h3>
          
          <div className="mb-6">
            <h4 className="text-xl font-semibold text-gray-700 mb-3">1. Obchodní část (Neregulovaná)</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li><strong>Cena za odebranou silovou elektřinu (Kč/MWh):</strong> To je samotné "zboží". Cena, kterou vidíte v reklamách (např. 2 900 Kč/MWh). Pokud máte dvoutarif (VT a NT), máte zde dvě různé ceny.</li>
              <li><strong>Stálý měsíční plat (Kč/měsíc):</strong> Administrativní poplatek obchodníkovi za vedení účtu. Bývá kolem 100–130 Kč měsíčně.</li>
            </ul>
          </div>

          <div className="mb-6">
            <h4 className="text-xl font-semibold text-gray-700 mb-3">2. Regulovaná část (Státní)</h4>
            <p className="text-gray-700 mb-3">Tuto část určuje Energetický regulační úřad (ERÚ). Jsou to poplatky za dráty, údržbu sítě a podporu zdrojů.</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Poplatek za distribuci (Kč/MWh):</strong> Platba za přenos elektřiny k vám domů. Liší se podle toho, zda jste ve VT (drahé) nebo NT (levné). Zde vzniká ta velká úspora u "nočního proudu" (pouze zde).</li>
              <li><strong>Stálý plat za rezervovaný příkon (Kč/měsíc):</strong> Poplatek za váš hlavní jistič. Platíte za to, že distributor drží kapacitu sítě pro váš dům, i kdybyste nic nespotřebovali. Čím silnější jistič (např. 3x40 A místo 3x25 A), tím víc platíte.</li>
              <li><strong>Poplatek za systémové služby (Kč/MWh):</strong> Platba pro ČEPS (provozovatele páteřní sítě). Z těchto peněz se platí udržování rovnováhy v síti (aby to nespadlo, když přestane foukat vítr).</li>
              <li><strong>Poplatek na POZE (Podpora obnovitelných zdrojů):</strong> Příspěvek na dotace pro solární a větrné elektrárny. Výpočet: Platí se buď 495 Kč za každou spotřebovanou MWh, NEBO podle velikosti jističe (pokud máte malou spotřebu). Platíte vždy tu nižší z obou variant.</li>
              <li><strong>Poplatek za činnost OTE (Kč/měsíc):</strong> Malá částka (cca 5 Kč) pro operátora trhu, který zpracovává data a fakturaci.</li>
            </ul>
          </div>

          <div className="mb-6">
            <h4 className="text-xl font-semibold text-gray-700 mb-3">Daň z elektřiny</h4>
            <p className="text-gray-700">Ekologická daň (28,30 Kč/MWh).</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-900">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Položka (Složka ceny)</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Popis</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Cena D01d (Běžná)</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Cena D25d (Topení/Bojler)</th>
                </tr>
              </thead>
              <tbody>
                {priceComponents.map((component, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                    <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">{component.component}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-700">{component.description}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">{component.d01d}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">{component.d25d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Reálné srovnání PRE tarifů</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-900">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Složka ceny</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Co to je a komu se platí</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold text-green-300">Cena pro SPRÁVNÝ tarif (D25d)</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold text-red-300">Cena pro ŠPATNÝ tarif (D01d)</th>
                </tr>
              </thead>
              <tbody>
                {tariffComparison.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                    <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">{row.component}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-700">{row.description}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 font-semibold text-green-700 whitespace-pre-line">{row.correct}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 font-semibold text-red-700 whitespace-pre-line">{row.wrong}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

