export default function MotivationSection() {
  return (
    <section id="motivace" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">1/ Motivace</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Základní důvody</h3>
          <ul className="space-y-3 text-lg text-gray-700">
            <li className="flex items-start">
              <span className="mr-3 font-bold">1.</span>
              <span>Časová úspora</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-bold">2.</span>
              <span>Mentální úspora</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-bold">3.</span>
              <span>Technologická gramotnost – alfa omega, bez toho jste mimo</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-bold">4.</span>
              <span>Množství aplikací – bude celý život jenom růst. Smiřte se a připravte se na to.</span>
            </li>
          </ul>
          <p className="text-lg text-gray-700 mt-4">
            Myslím, že každý kdo s náma pracuje by měl být pokročilý uživatel, jinak se hrozně brzdí
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Zásadní mentální nastavení</h3>
          <ul className="space-y-3 text-lg text-gray-700">
            <li className="flex items-start">
              <span className="mr-3 font-bold">1.</span>
              <span>Pozitivní přístup</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-bold">2.</span>
              <span>Odvaha zkoušet věci dělat sám.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-bold">3.</span>
              <span>Veškeré aplikace jsou dělaný pro lidi, ne pro ajtáky..</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-bold">4.</span>
              <span>Když něco chci – měl bych schopný toho sám dosáhnout (BTW. obecně velmi dobrá schopnost v životě)</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

