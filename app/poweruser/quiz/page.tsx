"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizProgress from "@/components/quiz/QuizProgress";
import QuizResults from "@/components/quiz/QuizResults";
import { powerUserQuizQuestions } from "@/data/powerUserQuizQuestions";

export default function PowerUserQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showHint, setShowHint] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }
    
    if (currentQuestion < powerUserQuizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
        setShowHint(true);
      }, 2000);
    } else {
      setTimeout(() => {
        setIsFinished(true);
      }, 2000);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setCorrectAnswers(0);
    setShowHint(true);
    setIsFinished(false);
  };

  const toggleHint = () => {
    setShowHint(prev => !prev);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto px-4 py-12 max-w-3xl">
          <QuizResults
            correct={correctAnswers}
            total={powerUserQuizQuestions.length}
            onRestart={handleRestart}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          💻 Kvíz o Power User
        </h1>
        
        <div className="mb-6">
          <QuizProgress
            current={currentQuestion + 1}
            total={powerUserQuizQuestions.length}
          />
        </div>

        <div className="mb-4 flex justify-end">
          <button
            onClick={toggleHint}
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            {showHint ? "Skrýt nápovědu" : "Zobrazit nápovědu"}
          </button>
        </div>

        <QuizQuestion
          question={powerUserQuizQuestions[currentQuestion]}
          onAnswer={handleAnswer}
          showHint={showHint}
        />
      </main>
    </div>
  );
}


