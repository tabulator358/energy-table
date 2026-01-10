"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBolt, FaUserCog, FaTable, FaChartBar } from "react-icons/fa";

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: "/energie", label: "Energie", icon: FaBolt },
    { href: "/poweruser", label: "Power User", icon: FaUserCog },
    { href: "/numbers", label: "Apple Numbers", icon: FaTable },
    { href: "/socialismus", label: "Socialismus", icon: FaChartBar },
  ];

  // Check if current path starts with the nav item href for active state
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors">
            Tabulator akademie
          </Link>
          <div className="flex gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
                    active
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

