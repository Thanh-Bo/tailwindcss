import React from "react";

const Button = ({ label, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`${className} p-2 bg-gray-200 rounded `}
    >
      {label}
    </button>
  );
};

export default Button;
