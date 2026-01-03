import React from 'react';
import DetailHeader from './DetailHeader';
import MetricsGrid from './MetricsGrid';
import AlphaChart from './AlphaChart';
import HistoryTable from './HistoryTable';

const DetailOverlay = ({ stock, history, chartData, onClose }) => {
  if (!stock) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-6 backdrop-blur-xl"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1400px] h-[90vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
        style={{
          backgroundColor: 'var(--color-background)',
          border: '1px solid var(--color-border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <DetailHeader stock={stock} onClose={onClose} />

        <div
          className="flex-1 overflow-y-auto p-10"
          style={{
            background: `linear-gradient(to bottom, var(--color-background), var(--color-surface))`,
          }}
        >
          <MetricsGrid stock={stock} />
          <AlphaChart data={chartData} />
          <HistoryTable history={history} />
        </div>
      </div>
    </div>
  );
};

export default DetailOverlay;
