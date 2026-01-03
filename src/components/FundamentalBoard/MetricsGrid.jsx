import React from 'react';

const safeFormat = (val, decimals = 1) => {
  if (val === null || val === undefined || isNaN(val)) return '--';
  return parseFloat(val).toFixed(decimals);
};

const MetricsGrid = ({ stock }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
      <div
        className="p-6 rounded-2xl"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div
          className="text-[11px] font-bold uppercase tracking-wider mb-3"
          style={{ color: 'var(--color-textMuted)' }}
        >
          System Ratings
        </div>
        <div
          className={`text-3xl font-black`}
          style={{
            color:
              stock.latest.S > stock.latest.SMA ? 'var(--color-success)' : 'var(--color-error)',
          }}
        >
          {safeFormat(stock.latest.S)}
        </div>
      </div>
      <div
        className="p-6 rounded-2xl"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div
          className="text-[11px] font-bold uppercase tracking-wider mb-3"
          style={{ color: 'var(--color-textMuted)' }}
        >
          Market Price
        </div>
        <div className="text-3xl font-black" style={{ color: 'var(--color-text)' }}>
          ₹{stock.latest.Share_Price?.toLocaleString()}
        </div>
      </div>
      <div
        className="p-6 rounded-2xl"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div
          className="text-[11px] font-bold uppercase tracking-wider mb-3"
          style={{ color: 'var(--color-textMuted)' }}
        >
          Stability Score
        </div>
        <div className="text-3xl font-black text-blue-500">{stock.latest.Stability_Score}/4</div>
      </div>
      <div
        className="p-6 rounded-2xl"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div
          className="text-[11px] font-bold uppercase tracking-wider mb-3"
          style={{ color: 'var(--color-textMuted)' }}
        >
          Growth Score
        </div>
        <div className="text-3xl font-black" style={{ color: 'var(--color-warning)' }}>
          {safeFormat(stock.latest.P, 1)}/20
        </div>
      </div>
    </div>
  );
};

export default MetricsGrid;
