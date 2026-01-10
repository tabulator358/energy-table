"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import SocialismQuizQuestion from "@/components/quiz/SocialismQuizQuestion";
import QuizProgress from "@/components/quiz/QuizProgress";
import SocialismQuizResults from "@/components/quiz/SocialismQuizResults";
import { socialismusQuizQuestions } from "@/data/socialismusQuizQuestions";

export default function SocialismQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showLabel, setShowLabel] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [results, setResults] = useState<{ [key: string]: number }>({});

  const handleAnswer = (label: string) => {
    setResults(prev => ({
      ...prev,
      [label]: (prev[label] || 0) + 1
    }));
    
    if (currentQuestion < socialismusQuizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
        setShowLabel(false);
      }, 2000);
    } else {
      setTimeout(() => {
        setIsFinished(true);
      }, 2000);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setResults({});
    setShowLabel(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto px-4 py-12 max-w-3xl">
          <SocialismQuizResults
            results={results}
            total={socialismusQuizQuestions.length}
            onRestart={handleRestart}
          />
        </main>
      </div>
    );
  }

  const currentQ = socialismusQuizQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          📊 Měření míry socialismu
        </h1>
        
        <div className="mb-6">
          <QuizProgress
            current={currentQuestion + 1}
            total={socialismusQuizQuestions.length}
          />
        </div>

        <SocialismQuizQuestion
          question={currentQ}
          onAnswer={(label: string) => handleAnswer(label)}
        />
      </main>
    </div>
  );
}

