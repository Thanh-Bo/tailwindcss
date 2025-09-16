import React, { useState } from 'react';
import Button from './Button';

const Calculator = () => {
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    if (value === 'C') {
      setInput('');
    } else if (value === '←') {
      setInput(input.slice(0, -1));
    } else if (value === '=') {
      try {
        setInput(eval(input).toString()); // Not recommended for production
      } catch {
        setInput('Error');
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    'C', '←', '%', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '=', '√', 'x^y'
  ];

  return (
    <div className="w-96 mx-auto mt-10 bg-white p-5 rounded shadow-lg">
      <input
        type="text"
        value={input}
        readOnly
        className="w-full mb-4 p-2 text-right border rounded text-2xl"
      />
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((btn, index) => (
          <Button
            key={index}
            label={btn}
            className={btn === 'C' ? 'bg-red-500 text-white' : 'bg-gray-200'}
            onClick={() => handleClick(btn)}
          />
        ))}
        
      </div>
    </div>
    
  );
};

export default Calculator;
