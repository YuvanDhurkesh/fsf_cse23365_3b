import React, { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');

  const calculateSum = (numStr) => {
    // Remove any non-numeric characters (though input type is number, allows 'e' etc)
    const digits = numStr.toString().replace(/\D/g, '');
    if (!digits) return 0;
    return digits.split('').reduce((acc, curr) => acc + parseInt(curr, 10), 0);
  };

  const sum = calculateSum(input);

  // Determine if we should show the result
  const hasInput = input.length > 0;

  return (
    <div className="app-container">
      <div className="calculator-wrapper">
        <h1 className="title">Digit Sum</h1>
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter number..."
          className="minimal-input"
          autoFocus
        />

        <div className={`result-display ${hasInput ? 'visible' : ''}`}>
          <span className="label">Sum</span>
          <span className="value">{sum}</span>
        </div>
      </div>
    </div>
  );
}

export default App;
