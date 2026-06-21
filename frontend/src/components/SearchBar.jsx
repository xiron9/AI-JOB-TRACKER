import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ query, onQueryChange }) => {
  return (
    <div className="input-wrapper search-wrapper select-none">
      <Search size={16} className="input-icon text-zinc-400" />
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Filter pipeline by company or role..."
        className="input-recessed w-full pl-10"
      />
    </div>
  );
};

export default SearchBar;
