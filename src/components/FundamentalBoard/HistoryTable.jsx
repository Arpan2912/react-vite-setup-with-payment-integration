import React from 'react';

const safeFormat = (val, decimals = 1) => {
  if (val === null || val === undefined || isNaN(val)) return '--';
  return parseFloat(val).toFixed(decimals);
};

const HistoryTable = ({ history }) => {
  return (
    <div className="space-y-5">
      <div
        className="text-[10px] font-bold uppercase tracking-[0.3em] mb-3"
        style={{ color: 'var(--color-textMuted)' }}
      >
        Historical Quarterly Matrix
      </div>
      <div
        className="rounded-2xl overflow-hidden"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr
                className="font-bold uppercase tracking-wider text-[11px]"
                style={{
                  borderBottom: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-background)',
                  color: 'var(--color-textDim)',
                }}
              >
                <th className="px-8 py-5">Timeline</th>
                <th className="px-8 py-5">System Ratings</th>
                <th className="px-8 py-5">Price Index</th>
                <th className="px-8 py-5">Stability Score</th>
                <th className="px-8 py-5">Growth Score</th>
                <th className="px-8 py-5 text-right">Regime</th>
              </tr>
            </thead>
            <tbody style={{ borderTop: '1px solid var(--color-border)' }}>
              {[...history].reverse().map((r, i) => (
                <tr
                  key={i}
                  className="transition-colors"
                  style={{
                    borderBottom: i < history.length - 1 ? '1px solid var(--color-border)' : 'none',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = 'rgba(var(--color-primary), 0.05)')
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <td
                    className="px-8 py-4 font-semibold"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    {r.Quarter}
                  </td>
                  <td
                    className={`px-8 py-4 font-black text-base`}
                    style={{ color: r.S > r.SMA ? 'var(--color-success)' : 'var(--color-error)' }}
                  >
                    {safeFormat(r.S)}
                  </td>
                  <td className="px-8 py-4 font-semibold" style={{ color: 'var(--color-text)' }}>
                    ₹{r.Share_Price?.toLocaleString()}
                  </td>
                  <td
                    className="px-8 py-4 font-semibold"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    {r.Stability_Score || 0}/4
                  </td>
                  <td className="px-8 py-4 font-semibold" style={{ color: 'var(--color-warning)' }}>
                    {safeFormat(r.P, 1)}/20
                  </td>
                  <td
                    className="px-8 py-4 text-right font-bold uppercase text-[9px]"
                    style={{ color: 'var(--color-textDim)' }}
                  >
                    {r.Regime || 'STABLE'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryTable;
