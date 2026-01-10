import Link from "next/link";

export default function NumbersLinkSection() {
  return (
    <section id="numbers" className="bg-white p-8 mb-8 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">11/ Numbers</h2>
      
      <div className="space-y-4 text-lg text-gray-700">
        <p className="mb-4">
          <strong>Zásadní</strong>
        </p>
        <Link
          href="/numbers"
          className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
        >
          Přejít na sekci Apple Numbers
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}


