import React from 'react';

const FilterPanel = ({ selectedStatus, onStatusChange, selectedSort, onSortChange }) => {
  return (
    <div className="filter-panel select-none">
      <div className="filter-group">
        <span className="label font-mono text-[10px] tracking-wider text-zinc-400">Stage:</span>
        <select
          id="filter-status"
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="input-recessed filter-select py-1.5 px-3 text-xs"
        >
          <option value="All">All Stages</option>
          <option value="Wishlist">Wishlist</option>
          <option value="Applied">Applied</option>
          <option value="OA Scheduled">OA Scheduled</option>
          <option value="OA Cleared">OA Cleared</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="filter-group">
        <span className="label font-mono text-[10px] tracking-wider text-zinc-400">Sort:</span>
        <select
          id="sort-order"
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value)}
          className="input-recessed filter-select py-1.5 px-3 text-xs"
        >
          <option value="newest">Newest Applied</option>
          <option value="oldest">Oldest Applied</option>
          <option value="deadline">Upcoming Deadline</option>
        </select>
      </div>
    </div>
  );
};

export default FilterPanel;
