import React , {useState} from 'react';
import Button from './Button';

const Calculator2 = () => {
    const [input, setInput] = useState('');
    const handleClick = (value) => {
        if (value === 'C') setInput('');
        else if (value === "←") setInput(input.slice(0 , -1));
        else if (value === "="){
            try {
                setInput(eval(input));
            }
            catch{
                setInput('Error');
            }
        }
        else setInput(input + value);// - * / ? 
    };
    const button = [
        'C', '←', '%', '/',
        '7', '8', '9', '*',
        '4', '5', '6', '-',
        '1', '2', '3', '+',
        '0', '.', '=', 
    ];
    return (
        <div className='w-80  bg-gray-800 rounded-xl p-9'>
            <input type = 'text' value = {input} readOnly
            className='w-full text-right rounded text-1xl mb-4 p-2'/>
            <div className='grid grid-cols-4 gap-3'>
                {button.map((btn , index) => (
                    <Button key = {index}   
                    label = {btn}
                    className = {btn === 'C' ? 'bg-red-400  text-white' : '' }
                    onClick = {() => handleClick(btn)}
                    />

                ))}
            </div>
        </div>
    );
};

export default Calculator2;