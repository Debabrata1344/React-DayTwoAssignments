import React, { useEffect, useRef } from 'react';
import './form.css';

const FocusedForm = () => {
  // 1. Create a reference for the input
  const inputRef = useRef(null);

  // 2. Focus the input on page load (component mount)
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="form-container">
      <h2>Auto-Focus Form</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="input-group">
          <label>First Name (Auto-focused):</label>
          <input 
            ref={inputRef} 
            type="text" 
            placeholder="Type your name..." 
          />
        </div>
        <div className="input-group">
          <label>Last Name:</label>
          <input type="text" placeholder="Type your last name..." />
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default FocusedForm;
