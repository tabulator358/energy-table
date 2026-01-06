import Link from "next/link";
import Navigation from "@/components/Navigation";
import { FaInfoCircle, FaQuestionCircle } from "react-icons/fa";

export default function PowerUserPage() {
  const sections = [
    {
      href: "/poweruser/infopage",
      title: "Infopage",
      icon: FaInfoCircle,
      description: "Komplexní informace o Power User - klávesové zkratky, soukromí, efektivita a pokročilé techniky",
    },
    {
      href: "/poweruser/quiz",
      title: "Kvíz",
      icon: FaQuestionCircle,
      description: "Otázky k otestování vašich znalostí o Power User technikách",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            💻 Power User
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Studijní materiál o Power User - informace a kvíz
          </p>
        </div>

        <div className="mb-16">
          <div className="aspect-video w-full border-2 border-gray-900">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/DWPBcgwckKY"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-gray-400 transition-all group"
              >
                <div className="flex flex-col">
                  <div className="mb-4">
                    <Icon className="text-3xl text-gray-900" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-3">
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

