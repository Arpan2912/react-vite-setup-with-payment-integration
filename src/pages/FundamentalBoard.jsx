import React, { useState, useMemo } from 'react';
import FileUploadScreen from '../components/FundamentalBoard/FileUploadScreen';
import SearchBar from '../components/FundamentalBoard/SearchBar';
import StockCard from '../components/FundamentalBoard/StockCard';
import DetailOverlay from '../components/FundamentalBoard/DetailOverlay';

const FundamentalBoard = () => {
  const [data, setData] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [search, setSearch] = useState('');

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) return;

      const headers = lines[0].split(',').map((h) => h.trim().replace(/\s+/g, '_'));

      const parsed = lines
        .slice(1)
        .map((line) => {
          const vals = line.split(',');
          const obj = {};
          headers.forEach((h, i) => {
            const v = vals[i]?.trim();
            obj[h] = isNaN(v) || v === '' ? v : parseFloat(v);
          });

          if (obj.S === undefined && obj.System_Ratings !== undefined) obj.S = obj.System_Ratings;
          if (obj.Stability_Score === undefined && obj.Stability !== undefined)
            obj.Stability_Score = obj.Stability;
          if (obj.P === undefined && obj.Growth_Score !== undefined) obj.P = obj.Growth_Score;

          if (obj.Interest_Coverage && obj.Stability_Score === undefined) {
            const ic = obj.Interest_Coverage > 3 ? 1 : -1;
            const cc = obj.Core_Contribution > 0.8 ? 1 : -1;
            const oi = obj.Other_Income_Ratio < 0.3 ? 1 : -1;
            let s = ic + cc + oi;
            if (ic === 1 && cc === 1 && oi === 1) s += 1;
            obj.Stability_Score = s;
          }
          return obj;
        })
        .filter((o) => o.Company);
      setData(parsed);
    };
    reader.readAsText(file);
  };

  const companiesSummary = useMemo(() => {
    const names = [...new Set(data.map((d) => d.Company))];
    const list = names.map((name) => {
      const history = data
        .filter((d) => d.Company === name)
        .sort((a, b) => new Date(a.Quarter) - new Date(b.Quarter));
      const latest = history[history.length - 1];
      const p = latest.P || latest.Growth_Score || 0;
      let zone = {
        label: 'SUPER',
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10',
        hex: '#10b981',
      };
      if (p <= 3)
        zone = { label: 'MILD', color: 'text-yellow-400', bg: 'bg-yellow-400/10', hex: '#fbbf24' };
      else if (p <= 7)
        zone = { label: 'GOOD', color: 'text-blue-500', bg: 'bg-blue-500/10', hex: '#3b82f6' };

      return { name, latest, history, zone };
    });

    if (!search) return list;
    return list.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
  }, [data, search]);

  const activeHistory = useMemo(() => {
    if (!selectedStock) return [];
    return data
      .filter((d) => d.Company === selectedStock.name)
      .sort((a, b) => new Date(a.Quarter) - new Date(b.Quarter));
  }, [selectedStock, data]);

  const ratingChartData = useMemo(() => {
    return activeHistory.filter((d) => d.S !== null && !isNaN(d.S));
  }, [activeHistory]);

  if (data.length === 0) {
    return <FileUploadScreen onFileSelect={handleFile} />;
  }

  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>
      <div
        className="min-h-screen flex flex-col"
        style={{
          backgroundColor: 'var(--color-background)',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <main className="p-8 max-w-[1600px] mx-auto w-full">
          <SearchBar search={search} onSearchChange={setSearch} onNewFeed={() => setData([])} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {companiesSummary.map((stock, idx) => (
              <StockCard key={idx} stock={stock} onClick={() => setSelectedStock(stock)} />
            ))}
          </div>
        </main>

        <DetailOverlay
          stock={selectedStock}
          history={activeHistory}
          chartData={ratingChartData}
          onClose={() => setSelectedStock(null)}
        />
      </div>
    </>
  );
};

export default FundamentalBoard;
