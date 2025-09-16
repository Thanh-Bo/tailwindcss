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
    let calculatedScore = 0 ; 
    let feedbackMessages = {};
    Data.forEach((item, index) => {
      const selectedAnswer = document.querySelector(
        `input[name='question-${index}']:checked`
      );
      if (selectedAnswer){
        const answer = parseInt(selectedAnswer.value);
        if (answer === item.answer){
          calculatedScore++;
          feedbackMessages[index] = {
            message : "Correct!",
            style : 'text-green-600 font-bold',
          };
        }
        else {
          feedbackMessages[index] = {
            message : "Wrong!",
            style : 'text-red-600 font-bold'
          };
        }
      }
      else{
        feedbackMessages[index] = {
          message: 'Fill out!',
          style : 'text-yellow-600 font-bold'
        };
      }
    });
    setScore(calculatedScore);
    setFeedback(feedbackMessages);
  };
  return (
    <div className="bg-gray-200 min-h-screen flex items-center justify-center">
      <div className="bg-white rounder-lg w-96 p-7">
        <h1 className="text-2xl font-bold text-center m-6">Quiz App</h1>
        <div>
          {Data.map((item , index) => (
            <div key = {index} className="mb-6 bg-red-100 rounded-xl p-5">
              <h3 className="text-lg font-semibold mb-3">
                {index + 1}. {item.question}
              </h3>
              {item.options.map((option , i ) => (
                <div key = {i} className="mb-2">
                  <input type = 'radio' name = {`question-${index}`}
                          value = {i} className="mr-2"/>
                  <label text-gray-800>
                    {option}
                  </label>
                </div>
              ))}
              {feedback[index] && (
                <div className= {`m-2 ${feedback[index].style}`}>
                  {feedback[index].message}
                </div>
              )}
            </div>
          ))}
        </div>
        <button onClick={handleSubmit} 
                className="w-full bg-green-400 hover:bg-green-500 text-white py-2 rounded-lg m-4">
              Submit
        </button>
        {score !== null && (
          <div className="mt-5 text-center text-lg font-bold">
            {score} / {Data.length}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
