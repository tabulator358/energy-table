export default function DirectoriesSection() {
  return (
    <section id="adresare" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">6/ Adresáře</h2>
      
      <div className="space-y-4 text-lg text-gray-700">
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="mr-3">•</span>
            <span>Poznej co máš na iCloud</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">•</span>
            <span><strong>Používejte stromovou strukturu!</strong></span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">•</span>
            <span>Udržuj si pořádek</span>
          </li>
        </ul>

        <div className="bg-gray-50 rounded-lg p-6 mt-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Užitečné zkratky ve Finderu:</h3>
          <dl className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + ↑ / ↓</dt>
              <dd className="text-gray-700">Přechod mezi složkami ve Finderu</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Delete</dt>
              <dd className="text-gray-700">Smaže soubor</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">Mezerník</dt>
              <dd className="text-gray-700">Rychlý náhled (Quick Look) – i ve zprávách</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

