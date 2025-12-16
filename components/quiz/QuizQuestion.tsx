"use client";

import { useState } from "react";
import { QuizQuestion as QuizQuestionType } from "@/data/quizQuestions";

interface QuizQuestionProps {
  question: QuizQuestionType;
  onAnswer: (isCorrect: boolean) => void;
  showHint: boolean;
}

export default function QuizQuestion({ question, onAnswer, showHint }: QuizQuestionProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleOptionClick = (optionIndex: number) => {
    if (showFeedback) return;
    
    setSelectedOption(optionIndex);
    const isCorrect = question.options[optionIndex].isCorrect;
    setShowFeedback(true);
    
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedOption(null);
      setShowFeedback(false);
    }, 2000);
  };

  return (
    <div className="bg-white border-2 border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>
      
      {showHint && (
        <div className="bg-gray-50 border-2 border-gray-300 p-4 mb-6">
          <p className="text-sm text-gray-700">
            <strong>💡 Nápověda:</strong> {question.hint}
          </p>
        </div>
      )}

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = option.isCorrect;
          let bgColor = "bg-white hover:bg-gray-50";
          
          if (showFeedback && isSelected) {
            bgColor = isCorrect ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500";
          } else if (showFeedback && isCorrect) {
            bgColor = "bg-green-50 border-green-300";
          }

          return (
            <button
              key={index}
              onClick={() => handleOptionClick(index)}
              disabled={showFeedback}
                className={`w-full text-left p-4 border-2 transition-all ${
                  isSelected ? "border-gray-900" : "border-gray-300"
                } ${bgColor} ${showFeedback ? "cursor-default" : "cursor-pointer hover:border-gray-500"}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-900">{option.text}</span>
                {showFeedback && isSelected && (
                  <span className="text-2xl">{isCorrect ? "✓" : "✗"}</span>
                )}
                {showFeedback && !isSelected && isCorrect && (
                  <span className="text-2xl text-green-600">✓</span>
                )}
              </div>
              {showFeedback && isSelected && (
                <p className={`mt-2 text-sm ${isCorrect ? "text-green-700" : "text-red-700"}`}>
                  {option.feedback}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

