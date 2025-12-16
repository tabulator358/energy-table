"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaInfoCircle, FaQuestionCircle } from "react-icons/fa";

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: "/infopage", label: "Infopage", icon: FaInfoCircle },
    { href: "/quiz", label: "Kvíz", icon: FaQuestionCircle },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors">
            Energie Web App
          </Link>
          <div className="flex gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-gray-900 border-b-2 border-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Icon className="text-sm" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

