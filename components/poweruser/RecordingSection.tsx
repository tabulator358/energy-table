export default function RecordingSection() {
  return (
    <section id="nahravani-videi" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">8/ Nahrávání videí a screenshoty</h2>
      
      <div className="space-y-4 text-lg text-gray-700">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Zkratky:</h3>
          <dl className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Shift + 3</dt>
              <dd className="text-gray-700">Screenshot celé obrazovky</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Shift + 4</dt>
              <dd className="text-gray-700">Screenshot výběru</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start">
              <dt className="font-mono font-bold text-gray-900 min-w-[200px] mb-2 sm:mb-0">CMD + Shift + 5</dt>
              <dd className="text-gray-700">Nahrávání videa a další možnosti</dd>
            </div>
          </dl>
        </div>
        <p className="mt-4">
          <strong>Nahrávejte maximum videí</strong> → i krátkých, většinou tak někomu vysvětlíte co má udělat a může se k tomu snadno vrátit.
        </p>
      </div>
    </section>
  );
}

