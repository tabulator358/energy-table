import Link from "next/link";
import Navigation from "@/components/Navigation";
import { FaBolt, FaUserCog, FaTable, FaChartBar } from "react-icons/fa";

export default function Home() {
  const sections = [
    {
      href: "/energie",
      title: "⚡ Energie",
      icon: FaBolt,
      description: "Studijní materiál o energii - informace a kvíz",
    },
    {
      href: "/poweruser",
      title: "💻 Power User",
      icon: FaUserCog,
      description: "Průvodce pokročilým používáním počítače - klávesové zkratky, soukromí, efektivita",
    },
    {
      href: "/numbers",
      title: "📊 Apple Numbers",
      icon: FaTable,
      description: "Kompletní průvodce tabulkami - funkce, klávesové zkratky, formátování a testovací soubory",
    },
    {
      href: "/socialismus",
      title: "📊 Měření míry socialismu",
      icon: FaChartBar,
      description: "Kvíz k určení vaší míry socialismu",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Tabulator akademie
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Vyberte sekci pro pokračování
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="bg-white border-2 border-gray-200 rounded-lg p-12 hover:border-gray-400 transition-all group hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6">
                    <Icon className="text-5xl text-gray-900" />
                  </div>
                  <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                    {section.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">{section.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
