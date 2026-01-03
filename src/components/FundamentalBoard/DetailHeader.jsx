import React from 'react';

const DetailHeader = ({ stock, onClose }) => {
  return (
    <div
      className="px-10 py-8 flex justify-between items-center shrink-0"
      style={{
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-surface)',
      }}
    >
      <div className="flex items-center gap-6">
        <div
          className="p-3 rounded-2xl"
          style={{ backgroundColor: 'var(--color-primary)', color: '#000' }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <div>
          <h2
            className="text-3xl font-black uppercase tracking-tight"
            style={{ color: 'var(--color-text)' }}
          >
            {stock.name}
          </h2>
          <div className="flex gap-2 mt-3">
            <span
              className={`text-[9px] font-bold px-2 py-1 rounded-md border ${stock.zone.color} border-current uppercase`}
            >
              {stock.zone.label} Momentum
            </span>
            <span
              className="text-[9px] font-bold px-2 py-1 rounded-md uppercase"
              style={{
                backgroundColor: 'var(--color-surfaceLight)',
                color: 'var(--color-textMuted)',
              }}
            >
              Regime: {stock.latest.Regime || 'Stable'}
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={onClose}
        className="w-10 h-10 rounded-full flex items-center justify-center font-black text-lg transition-all"
        style={{ backgroundColor: 'var(--color-surfaceLight)', color: 'var(--color-text)' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(244, 63, 94, 0.2)';
          e.currentTarget.style.color = 'var(--color-error)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--color-surfaceLight)';
          e.currentTarget.style.color = 'var(--color-text)';
        }}
      >
        ×
      </button>
    </div>
  );
};

export default DetailHeader;
