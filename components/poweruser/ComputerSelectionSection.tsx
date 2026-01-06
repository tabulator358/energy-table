export default function ComputerSelectionSection() {
  return (
    <section id="vyber-pocitace" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">2/ Výběr počítače</h2>
      
      <div className="space-y-4 text-lg text-gray-700">
        <p className="font-semibold text-xl text-gray-900 mb-4">
          Prostě kupte MacBook Air 16GB RAM
        </p>
        
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="mr-3">•</span>
            <span>MacBook bude středobod Vašeho všeho</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">•</span>
            <span><strong>Pro je na nic!!</strong> – pokud neděláte grafiku</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">•</span>
            <span>I pro osobní použití si vemte Air – je to skvělý deal – výkon, touchpad, tělo, zpracování</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

