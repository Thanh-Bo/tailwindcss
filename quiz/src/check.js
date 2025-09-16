// App.js
import React, { useState } from "react";
import './App.css';
const Data = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: 2, // Index of the correct answer (0-based)
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 1,
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3,
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Mark Twain", "Charles Dickens", "William Shakespeare", "J.K. Rowling"],
    answer: 2,
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["O2", "H2O", "CO2", "NaCl"],
    answer: 1,
  },
];

const App = () => {
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState({});

  const handleSubmit = () => {
    let calculatedScore = 0;
    let feedbackMessages = {};

    Data.forEach((item, index) => {
      const selectedAnswer = document.querySelector(
        `input[name="question-${index}"]:checked`
      );

      if (selectedAnswer) {
        const answerIndex = parseInt(selectedAnswer.value);
        if (answerIndex === item.answer) {
          calculatedScore++;
          feedbackMessages[index] = {
            message: "Correct!",
            style: "text-green-600 font-bold",
          };
        } else {
          feedbackMessages[index] = {
            message: "Wrong! Try harder!",
            style: "text-red-600 font-bold",
          };
        }
      } else {
        feedbackMessages[index] = {
          message: "You forgot to select an answer!",
          style: "text-black font-bold",
        };
      }
    });

    setScore(calculatedScore);
    setFeedback(feedbackMessages);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-5">
      <div className="bg-white p-10 rounded-lg shadow-md max-w-xl w-full">
        <h1 className="text-2xl font-bold text-center mb-6">Quiz App</h1>
        <div>
          {Data.map((item, index) => (
            <div key={index} className="mb-6 bg-red-200 p-5 rounded-xl">
              <h3 className="text-lg font-semibold mb-3">
                {index + 1}. {item.question}
              </h3>
              {item.options.map((option, i) => (
                <div key={i} className="mb-2">
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={i}
                    id={`q${index}-o${i}`}
                    className="mr-2"
                  />
                  <label htmlFor={`q${index}-o${i}`} className="text-gray-800">
                    {option}
                  </label>
                </div>
              ))}
              {feedback[index] && (
                <div className={`mt-2 ${feedback[index].style}`}>
                  {feedback[index].message}
                </div>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-md mt-4"
        >
          Submit
        </button>
        {score !== null && (
          <div className="mt-6 text-center text-lg font-bold">
            Your score: {score} out of {Data.length}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
