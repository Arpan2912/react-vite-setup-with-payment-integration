import React from 'react';

const FileUploadScreen = ({ onFileSelect }) => {
  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>
      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div className="max-w-lg w-full text-center">
          <div className="mb-8 flex justify-center" style={{ color: 'var(--color-textDim)' }}>
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <h1
            className="text-5xl font-bold mb-6 tracking-tight"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--color-textMuted)' }}
          >
            Viper StockWatch
          </h1>
          <p className="mb-12 text-sm" style={{ color: 'var(--color-textDim)' }}>
            Inject fundamental dataset to engage surveillance matrix.
          </p>
          <input
            type="file"
            id="csv-upload"
            className="hidden"
            accept=".csv"
            onChange={onFileSelect}
          />
          <button
            onClick={() => document.getElementById('csv-upload').click()}
            className="px-8 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-all shadow-lg inline-block"
            style={{ backgroundColor: 'var(--color-primary)', color: '#000' }}
          >
            Select Dataset
          </button>
        </div>
      </div>
    </>
  );
};

export default FileUploadScreen;
