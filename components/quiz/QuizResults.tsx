interface QuizResultsProps {
  correct: number;
  total: number;
  onRestart: () => void;
}

export default function QuizResults({ correct, total, onRestart }: QuizResultsProps) {
  const percentage = (correct / total) * 100;
  const getGrade = () => {
    if (percentage >= 90) return { grade: "Výborně", emoji: "🎉", color: "text-green-600" };
    if (percentage >= 75) return { grade: "Dobře", emoji: "👍", color: "text-blue-600" };
    if (percentage >= 60) return { grade: "Dostatečně", emoji: "😊", color: "text-yellow-600" };
    return { grade: "Zkus to znovu", emoji: "📚", color: "text-red-600" };
  };

  const { grade, emoji, color } = getGrade();

  return (
    <div className="bg-white border-2 border-gray-200 p-8 text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Kvíz dokončen!</h2>
      <div className={`text-4xl font-bold mb-4 ${color}`}>
        {correct} / {total}
      </div>
      <div className={`text-2xl font-semibold mb-6 ${color}`}>
        {grade} ({Math.round(percentage)}%)
      </div>
      <div className="w-full bg-gray-200 h-6 mb-6 border border-gray-300">
        <div
          className={`h-6 transition-all duration-500 ${
            percentage >= 90 ? "bg-green-600" :
            percentage >= 75 ? "bg-gray-700" :
            percentage >= 60 ? "bg-yellow-600" : "bg-red-600"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <button
        onClick={onRestart}
        className="bg-gray-900 text-white px-8 py-3 font-semibold hover:bg-gray-800 transition-colors border-2 border-gray-900"
      >
        Zkusit znovu
      </button>
    </div>
  );
}

