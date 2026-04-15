import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState("");

  return (
    <div className="search-container">
      <h2>Search Bar</h2>
      <input 
        type="text" 
        placeholder="Search here..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="output-label">
        <label>Result: <strong>{query.toUpperCase()}</strong></label>
      </div>
    </div>
  );
};

export default SearchBar;
