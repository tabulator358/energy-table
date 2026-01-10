import Link from "next/link";
import Navigation from "@/components/Navigation";
import { FaQuestionCircle } from "react-icons/fa";

export default function SocialismusPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            📊 Měření míry socialismu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Zjistěte, jaká je vaše míra socialismu prostřednictvím kvízu
          </p>
        </div>

        <div className="flex justify-center">
          <Link
            href="/socialismus/quiz"
            className="bg-white border-2 border-gray-200 rounded-lg p-12 hover:border-gray-400 transition-all group max-w-md w-full"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-6">
                <FaQuestionCircle className="text-5xl text-gray-900" />
              </div>
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                Kvíz
              </h2>
              <p className="text-gray-600 leading-relaxed">
                8 otázek k určení vaší míry socialismu
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}

