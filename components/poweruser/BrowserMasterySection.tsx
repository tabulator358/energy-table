export default function BrowserMasterySection() {
  return (
    <section id="browser" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">11/ Browser</h2>
      
      <div className="space-y-6">
        <div>
          <p className="text-lg text-gray-700 mb-4">
            Osobně si myslím, že <strong>Safari je nejlepší!</strong> – jednotný ekosystém
          </p>
          <p className="text-gray-700 mb-4">
            Je dobré umět používat různé browsery:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>• Všechno na internetu je optimalizované pro Chrome</li>
            <li>• <strong>Brave</strong> je nejlepší na blokování reklam a privacy</li>
            <li>• <strong>Firefox</strong> umí mít "kontejnery" které jsou dobré když chcete naráz být přihlášeni na víc účtech naráz</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Bezpečnost na internetu:</h3>
          <ol className="space-y-3 text-gray-700 list-decimal list-inside">
            <li><strong>Keychain</strong> – spravujte hesla bezpečně</li>
            <li><strong>Doména (URL adresa)</strong> – kontrolovat 3x, pokud někomu dáváte heslo, ať si ověří 3x</li>
          </ol>
        </div>
      </div>
    </section>
  );
}

