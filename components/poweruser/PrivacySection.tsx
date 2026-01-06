export default function PrivacySection() {
  return (
    <section id="soukromi" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">4/ Soukromí</h2>
      
      <div className="space-y-6">
        <div>
          <p className="text-lg text-gray-700 mb-4">
            <strong>Soukromí je normální.</strong> Není to drahé ani složité!!!
          </p>
          <p className="text-gray-700 mb-4">
            Hodně lidí kritizuje Čínu a nebo mluví o 1984, ale když mají kliknout na zavolat FaceTime, nebo dokonce zaplatit za VPN tak se jim nechce.
          </p>
          <p className="text-gray-700 mb-4">
            <strong>AI</strong> – soukromí je o to podstatnější, protože exploity jsou o to snažší.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Email</h3>
          <p className="text-gray-700 mb-2">Není moc privátní</p>
          <p className="text-gray-700">provider vidí všechno</p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">SMS</h3>
          <p className="text-gray-700 mb-2">není moc privátní</p>
          <p className="text-gray-700">tracker stojí Asi 500 Kč z AliExpressu</p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">E2EE (End-to-End Encryption)</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• FaceTime, WhatsApp, Telegram – OK</li>
            <li>• <strong>Signal</strong> – Super</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">VPN</h3>
          <p className="text-gray-700 mb-2">Super nápad, pro spoustu online služeb – jak trackuje operátor co děláte na netu</p>
          <p className="text-gray-700 mb-2">Provider vidí všechny URL adresy co navštěvujete</p>
          <p className="text-gray-700"><strong>Proton VPN</strong></p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Google</h3>
          <p className="text-gray-700">Kdykoli jste přihlášení Google všechno loguje</p>
        </div>
      </div>
    </section>
  );
}

