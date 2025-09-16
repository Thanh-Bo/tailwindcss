// App.js
import React, { useState, useEffect } from "react";
import "./App.css";
// start at the begining and time repeat each question
const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: 2,
  },
  {
    question: "Which language is primarily spoken in Brazil?",
    choices: ["Spanish", "Portuguese", "French", "German"],
    answer: 1,
  },
  {
    question: "What is the largest planet in our Solar System?",
    choices: ["Earth", "Jupiter", "Mars", "Saturn"],
    answer: 1,
  },
  {
    question: "Who wrote 'To Kill a Mockingbird'?",
    choices: ["Harper Lee", "F. Scott Fitzgerald", "George Orwell", "Mark Twain"],
    answer: 0,
  },
  {
    question: "What is the smallest prime number?",
    choices: ["0", "1", "2", "3"],
    answer: 2,
  },
];

const QuizApp = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [quizEnded, setQuizEnded] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setQuizEnded(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAnswerSelect = (index) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(index);
      if (index === questions[currentQuestion].answer) {
        setScore((prev) => prev + 1);
      }
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setQuizEnded(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setTimeLeft(60);
    setQuizEnded(false);
    setSelectedAnswer(null);
  };

  if (quizEnded) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-2xl font-bold">Quiz Finished!</h1>
        <p className="text-lg mt-2">Your score is {score} out of {questions.length}</p>
        <button
          onClick={handleRestart}
          className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">{questions[currentQuestion].question}</h2>
        <ul className="space-y-3">
          {questions[currentQuestion].choices.map((choice, index) => (
            <li
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`p-4 rounded-md cursor-pointer ${
                selectedAnswer === index
                  ? index === questions[currentQuestion].answer
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {choice}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between items-center">
          <p className="text-gray-600">Time Left: {timeLeft}s</p>
          <p className="text-gray-600">Score: {score}</p>
        </div>
        {selectedAnswer !== null && (
          <button
            onClick={handleNextQuestion}
            className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 w-full"
          >
            {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizApp;
