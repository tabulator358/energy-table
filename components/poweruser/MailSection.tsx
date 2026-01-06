export default function MailSection() {
  return (
    <section id="mail" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">10/ Mail</h2>
      
      <div className="space-y-4 text-lg text-gray-700">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Užitečné zkratky:</h3>
          <dl className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Shift + D</dt>
              <dd className="text-gray-700">Odeslat email</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + B</dt>
              <dd className="text-gray-700">Tučné písmo</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + I</dt>
              <dd className="text-gray-700">Kurzíva</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + U</dt>
              <dd className="text-gray-700">Podtržení</dd>
            </div>
          </dl>
        </div>
        
        <div className="mt-4">
          <p className="mb-2">Dát si všechny maily</p>
          <p>Není optimální pro dohledávání věcí</p>
        </div>
      </div>
    </section>
  );
}

