// App.js
import React, { useState, useEffect } from "react";
import "./App.css";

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
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft ,setTimeLeft] = useState(60);
  const [quizEnded, setQuizEnded] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  useEffect (() => {
      const timer = setInterval(() => {
          setTimeLeft((prev) => {
              if (prev === 0){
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
      if (selectedAnswer === null){
          setSelectedAnswer(index);
          if (index === questions[currentQuestion].answer){
              setScore((prev) => prev + 1);
          }
      }
  };
  
  const handleNextQuestion = () => {
      setTimeLeft(60);
      setSelectedAnswer(null);
      if (currentQuestion < questions.length - 1){
          setCurrentQuestion((prev) => prev + 1);
      }
      else{
          setQuizEnded(true);
      }
  };

  const handleStart = () => {
      setQuizStarted(true);
      setCurrentQuestion(0);
      setScore(0);
      setTimeLeft(60);
      setQuizEnded(false);
      setSelectedAnswer(null);
  };
  const handleRestart = () => {
    handleStart();
  };
  if (!quizStarted) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-2xl font-bold">Welcome to the Quiz!</h1>
        <button
          onClick={handleStart}
          className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-700"
        >
          Start Quiz
        </button>
      </div>
    );
  }

  if (quizEnded) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-2xl font-bold">Quiz Ended</h1>
        <p className="text-lg m-1 text-gray-500">{score} / {questions.length}</p>
        <button
          onClick={handleRestart}
          className="m-1 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600"
        >
          Restart
        </button>
      </div>
    );
  }
  return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
          <div className="bg-white rounded-xl w-full max-w-md p-5">
              <h2 className="text-xl font-semibold m-4">{questions[currentQuestion].question}</h2>
              <ul >
                  {questions[currentQuestion].choices.map((item, index) => (
                      <li 
                          key = {index}
                          onClick={() => handleAnswerSelect(index)}
                          className= {`p-4 m-2 rounded-xl cursor-pointer ${
                              selectedAnswer === index
                                  ? index == questions[currentQuestion].answer
                                      ? 'bg-green-500 text-white'
                                      : 'bg-red-500 text-white'
                                  : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                      >
                          {item}
                      </li>
                  ))}
              </ul>
              <div className="m-4 flex justify-between items-center">
                  <p className="text-gray-600">Time Left : {timeLeft}s</p>
                  <p className="text-gray-600">Score : {score}</p>
              </div>
              {selectedAnswer !== null && (
                  <button 
                      onClick={handleNextQuestion}
                      className="m-4 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-700 w-full"
                  >
                    {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
                  </button>
              )}
          </div>
      </div>
  );
  };

export default QuizApp;