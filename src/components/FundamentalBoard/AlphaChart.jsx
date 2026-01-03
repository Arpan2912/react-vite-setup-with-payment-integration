import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const AlphaChart = ({ data }) => {
  return (
    <div
      className="p-8 rounded-2xl mb-10"
      style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    >
      <div
        className="text-[10px] font-bold uppercase tracking-[0.3em] text-center mb-8"
        style={{ color: 'var(--color-textMuted)' }}
      >
        Alpha Convergence Analysis
      </div>
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="gradRating" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
            <XAxis
              dataKey="Quarter"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-textDim)', fontSize: 10, fontWeight: 600 }}
              dy={12}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-primary)', fontSize: 10, fontWeight: 600 }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-textMuted)', fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '12px',
                color: 'var(--color-text)',
              }}
            />
            <Area
              yAxisId="left"
              type="step"
              dataKey="S"
              stroke="var(--color-primary)"
              strokeWidth={2}
              fill="url(#gradRating)"
              name="System Ratings"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="Share_Price"
              stroke="var(--color-text)"
              strokeWidth={2}
              dot={{ r: 4, fill: 'var(--color-text)' }}
              name="Market Price"
            />
            <Legend verticalAlign="top" height={32} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AlphaChart;
