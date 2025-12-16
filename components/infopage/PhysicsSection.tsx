export default function PhysicsSection() {
  return (
    <section className="bg-white p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">1/ Fyzika</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">1. Co je to energie?</h3>
          <p className="text-gray-700 leading-relaxed">
            Ve fyzice definujeme energii jednoduše jako schopnost konat práci. Není to látka, kterou můžete držet v ruce, ale spíše vlastnost objektů a systémů. Pokud má něco energii, může to ovlivnit své okolí – pohnout jiným předmětem, zahřát ho nebo ho osvětlit.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">2. Nejdůležitější zákon:</h3>
          <p className="text-xl font-bold text-blue-600 mb-3">Zákon zachování energie</p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">Dělení energie:</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Kinetická energie</li>
            <li>Potenciální energie</li>
            <li>Tepelná (teplo)</li>
            <li>Chemická - benzin, plyn</li>
            <li>Elektrická → sama o sobě moc nejde uložit</li>
            <li>a další</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Jednotky</h3>
          <div className="bg-white rounded-lg p-6 border-2 border-gray-900">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Pojem</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Značka</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Jednotka</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Poznámka</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2 border-gray-300 hover:bg-gray-50">
                  <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">Energie</td>
                  <td className="border-2 border-gray-300 py-3 px-5 font-mono text-gray-700">E</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">Joule (J)</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-600">1 Joule ≈ energie k zvednutí jablka (100g) do výšky 1m</td>
                </tr>
                <tr className="border-b-2 border-gray-300 hover:bg-gray-50">
                  <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">Výkon</td>
                  <td className="border-2 border-gray-300 py-3 px-5 font-mono text-gray-700">P</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">Watt (W) = J/s</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-600">Joule za sekundu</td>
                </tr>
                <tr className="border-b-2 border-gray-300 hover:bg-gray-50">
                  <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">Příkon</td>
                  <td className="border-2 border-gray-300 py-3 px-5 font-mono text-gray-700">P</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">Watt (W)</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-600">Kolik energie se musí dodávat do spotřebiče</td>
                </tr>
                <tr className="border-b-2 border-gray-300 hover:bg-gray-50">
                  <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">Energie (praktická)</td>
                  <td className="border-2 border-gray-300 py-3 px-5 font-mono text-gray-700">E</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">kWh</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-600">Kilowatthodina - jednotka na faktuře</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">Kalorie</td>
                  <td className="border-2 border-gray-300 py-3 px-5 font-mono text-gray-700">cal</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">Kalorie (cal)</td>
                  <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-600">1 kalorie (cal) je množství energie potřebné k zahřátí 1 gramu vody o 1 stupeň Celsia</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

