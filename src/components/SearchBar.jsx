import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery, totalCount, filteredCount }) => {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by name, email, roll number, or course..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button
            className="clear-search-btn"
            onClick={() => setSearchQuery('')}
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <div className="student-count-badge">
        Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> students
      </div>
    </div>
  );
};

export default SearchBar;