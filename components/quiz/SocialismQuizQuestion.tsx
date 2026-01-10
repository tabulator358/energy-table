"use client";

import { useState } from "react";
import { SocialismQuizQuestion as SocialismQuizQuestionType } from "@/data/socialismusQuizQuestions";

interface SocialismQuizQuestionProps {
  question: SocialismQuizQuestionType;
  onAnswer: (label: string) => void;
}

export default function SocialismQuizQuestion({ question, onAnswer }: SocialismQuizQuestionProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showLabel, setShowLabel] = useState(false);

  const handleOptionClick = (optionIndex: number) => {
    if (showLabel) return;
    
    setSelectedOption(optionIndex);
    setShowLabel(true);
    const selectedLabel = question.options[optionIndex].label;
    
    setTimeout(() => {
      onAnswer(selectedLabel);
      setSelectedOption(null);
      setShowLabel(false);
    }, 2000);
  };

  return (
    <div className="bg-white border-2 border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          let bgColor = "bg-white hover:bg-gray-50";
          let borderColor = "border-gray-300";
          
          if (showLabel && isSelected) {
            bgColor = "bg-blue-50 border-blue-500";
            borderColor = "border-blue-500";
          }

          return (
            <button
              key={index}
              onClick={() => handleOptionClick(index)}
              disabled={showLabel}
              className={`w-full text-left p-4 border-2 transition-all ${
                isSelected ? borderColor : borderColor
              } ${bgColor} ${showLabel ? "cursor-default" : "cursor-pointer hover:border-gray-500"}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-900">{option.text}</span>
                {showLabel && isSelected && (
                  <span className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded">
                    {option.label}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

