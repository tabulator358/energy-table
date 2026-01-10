interface SocialismQuizResultsProps {
  results: { [key: string]: number };
  total: number;
  onRestart: () => void;
}

export default function SocialismQuizResults({ results, total, onRestart }: SocialismQuizResultsProps) {
  const categories = [
    { label: "Socialista", color: "bg-red-600", textColor: "text-red-700" },
    { label: "Socialista s kapitalistickou tváří", color: "bg-orange-600", textColor: "text-orange-700" },
    { label: "Liberál", color: "bg-blue-600", textColor: "text-blue-700" },
  ];

  const maxCategory = Object.keys(results).length > 0 
    ? Object.keys(results).reduce((a, b) => results[a] > results[b] ? a : b, Object.keys(results)[0])
    : null;

  return (
    <div className="bg-white border-2 border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Kvíz dokončen!</h2>
        <p className="text-lg text-gray-600 mb-6">
          Odpověděli jste na {total} otázek. Vaše odpovědi byly kategorizovány následovně:
        </p>
      </div>

      <div className="space-y-4 mb-8">
        {categories.map((category) => {
          const count = results[category.label] || 0;
          const percentage = total > 0 ? (count / total) * 100 : 0;
          
          return (
            <div key={category.label} className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-900">{category.label}</span>
                <span className={`font-bold ${category.textColor}`}>
                  {count} / {total} ({Math.round(percentage)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 h-6 border border-gray-300">
                <div
                  className={`h-6 transition-all duration-500 ${category.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {maxCategory && (
        <div className="text-center mb-6 p-4 bg-gray-50 border-2 border-gray-300 rounded">
          <p className="text-lg font-semibold text-gray-700">
            Vaše nejčastější kategorie: <span className="text-gray-900">{maxCategory}</span>
          </p>
        </div>
      )}

      <div className="text-center">
        <button
          onClick={onRestart}
          className="bg-gray-900 text-white px-8 py-3 font-semibold hover:bg-gray-800 transition-colors border-2 border-gray-900"
        >
          Zkusit znovu
        </button>
      </div>
    </div>
  );
}

