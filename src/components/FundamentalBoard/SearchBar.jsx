import React from 'react';

const SearchBar = ({ search, onSearchChange, onNewFeed }) => {
  return (
    <div className="flex items-center gap-4 mb-2">
      <div className="relative">
        <input
          type="text"
          placeholder="SEARCH ASSET..."
          value={search}
          className="rounded-lg px-4 py-2 text-[9px] font-bold outline-none w-48 transition-all uppercase tracking-wider"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-primary)',
            border: '1px solid',
          }}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <button
        onClick={onNewFeed}
        className="px-4 py-2 rounded-lg text-[9px] font-bold uppercase transition-all tracking-wider"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-textMuted)',
          border: '1px solid',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--color-primary)';
          e.currentTarget.style.borderColor = 'var(--color-primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--color-textMuted)';
          e.currentTarget.style.borderColor = 'var(--color-border)';
        }}
      >
        New Feed
      </button>
    </div>
  );
};

export default SearchBar;
