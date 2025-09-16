import React from 'react'

const Button1 = ({label, onClick , className = ""}) => {
  return (
    <button onClick={onClick}
    className= {`${className} p-3 bg-gray-500 rounded`}
    >
        {label}
    </button>
  );
};

export default Button1;