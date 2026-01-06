"use client";

import Link from "next/link";

type Section = {
  id: string;
  title: string;
  number: number;
  isLink: boolean;
  href?: string;
};

export default function Timeline() {
  const sections: Section[] = [
    { id: "motivace", title: "Motivace", number: 1, isLink: false },
    { id: "vyber-pocitace", title: "Výběr počítače", number: 2, isLink: false },
    { id: "psani-vsema-deseti", title: "Psaní všema deseti", number: 3, isLink: false },
    { id: "soukromi", title: "Soukromí", number: 4, isLink: false },
    { id: "klavesove-zkratky", title: "Klávesové zkratky", number: 5, isLink: false },
    { id: "adresare", title: "Adresáře", number: 6, isLink: false },
    { id: "cisty-pocitac", title: "Čistý počítač", number: 7, isLink: false },
    { id: "nahravani-videi", title: "Nahrávání videí a screenshoty", number: 8, isLink: false },
    { id: "mail", title: "Mail", number: 9, isLink: false },
    { id: "browser", title: "Browser", number: 10, isLink: false },
    { id: "ai", title: "AI", number: 11, isLink: false },
    { id: "apple-ekosystem", title: "Apple ekosystém", number: 12, isLink: false },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-white p-8 mb-8 border-2 border-gray-200 rounded-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Timeline</h2>
      <div className="relative pl-2">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-300"></div>
        
        <div className="space-y-3">
          {sections.map((section, index) => (
            <div key={section.id} className="relative flex items-center">
              {/* Timeline dot */}
              <div className="relative z-10 flex items-center justify-center w-10 h-10 bg-gray-900 rounded-full border-2 border-white shadow-sm">
                <span className="text-white text-xs font-bold">{section.number}</span>
              </div>
              
              {/* Content */}
              {section.isLink ? (
                <Link
                  href={section.href || "#"}
                  className="ml-4 flex-1 text-left hover:bg-gray-50 p-3 rounded-lg transition-all group hover:shadow-sm"
                >
                  <span className="text-gray-700 group-hover:text-gray-900 font-medium text-base">
                    {section.title}
                  </span>
                </Link>
              ) : (
                <button
                  onClick={() => scrollToSection(section.id)}
                  className="ml-4 flex-1 text-left hover:bg-gray-50 p-3 rounded-lg transition-all group hover:shadow-sm"
                >
                  <span className="text-gray-700 group-hover:text-gray-900 font-medium text-base">
                    {section.title}
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

