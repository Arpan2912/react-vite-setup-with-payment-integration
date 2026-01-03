import React from 'react';

const safeFormat = (val, decimals = 1) => {
  if (val === null || val === undefined || isNaN(val)) return '--';
  return parseFloat(val).toFixed(decimals);
};

const StockCard = ({ stock, onClick }) => {
  const isAbove = (stock.latest.S || 0) > (stock.latest.SMA || 0);

  return (
    <div
      onClick={onClick}
      className="rounded-[2.5rem] flex flex-col h-[460px] overflow-hidden cursor-pointer transition-all hover:scale-105"
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div
        className="h-1 w-full"
        style={{ backgroundColor: stock.zone.hex, boxShadow: `0 0 10px ${stock.zone.hex}` }}
      ></div>

      <div
        className="h-[30%] px-8 pt-8 pb-4 flex flex-col justify-start"
        style={{ borderBottom: '1px solid var(--color-border)' }}
      >
        <h3
          className="text-2xl font-black uppercase leading-tight transition-colors name-container"
          style={{ color: 'var(--color-text)' }}
        >
          {stock.name}
        </h3>
      </div>

      <div className="h-[70%] p-8 flex flex-col justify-between">
        <div className="space-y-4">
          <div
            className="flex justify-between items-center py-2"
            style={{ borderBottom: '1px solid var(--color-border)' }}
          >
            <span
              className="text-[12px] font-black uppercase tracking-widest"
              style={{ color: 'var(--color-textMuted)' }}
            >
              Market Price
            </span>
            <span className="text-lg font-black font-mono" style={{ color: 'var(--color-text)' }}>
              ₹{stock.latest.Share_Price?.toLocaleString()}
            </span>
          </div>
          <div
            className="flex justify-between items-center py-2"
            style={{ borderBottom: '1px solid var(--color-border)' }}
          >
            <span
              className="text-[12px] font-black uppercase tracking-widest"
              style={{ color: 'var(--color-textMuted)' }}
            >
              System Ratings
            </span>
            <span
              className={`text-2xl font-black ${isAbove ? 'text-glow-emerald' : 'text-glow-rose'}`}
              style={{ color: isAbove ? 'var(--color-success)' : 'var(--color-error)' }}
            >
              {safeFormat(stock.latest.S)}
            </span>
          </div>
          <div
            className="flex justify-between items-center py-2"
            style={{ borderBottom: '1px solid var(--color-border)' }}
          >
            <span
              className="text-[12px] font-black uppercase tracking-widest"
              style={{ color: 'var(--color-textMuted)' }}
            >
              Stability Score
            </span>
            <span
              className="text-xl font-black"
              style={{
                color:
                  stock.latest.Stability_Score >= 3 ? 'var(--color-success)' : 'var(--color-text)',
              }}
            >
              {stock.latest.Stability_Score >= 0 ? '+' : ''}
              {stock.latest.Stability_Score}
              <span className="text-[10px] opacity-40 ml-1">/ 4</span>
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span
              className="text-[12px] font-black uppercase tracking-widest"
              style={{ color: 'var(--color-textMuted)' }}
            >
              Growth Score
            </span>
            <span className="text-xl font-black" style={{ color: 'var(--color-warning)' }}>
              {safeFormat(stock.latest.P, 1)}
              <span className="text-[10px] opacity-40 ml-1">/ 20</span>
            </span>
          </div>
        </div>
        <div className="flex justify-end pt-2 opacity-20">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 22 3 22 10" />
            <line x1="10" y1="14" x2="22" y2="2" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default StockCard;
