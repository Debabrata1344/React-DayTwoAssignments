import React, { useState } from 'react';
import './secretmessage.css';

const SecretMessage = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="secret-container">
      <h2 className="secret-title">Secret Message</h2>
      
      <div className="checkbox-wrapper">
        <input 
          type="checkbox" 
          id="toggleSecret"
          checked={isVisible}
          onChange={(e) => setIsVisible(e.target.checked)} 
        />
        <label htmlFor="toggleSecret">Show Secret Message</label>
      </div>

      {/* Logical AND (&&) - Only renders if isVisible is true */}
      {isVisible && (
        <div className="message-box">
          <p> You are welcome !</p>
        </div>
      )}
    </div>
  );
};

export default SecretMessage;
