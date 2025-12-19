
import React from 'react';
import { AnalysisResult, SentimentLabel } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const getSentimentColor = (label: SentimentLabel) => {
    switch (label) {
      case SentimentLabel.POSITIVE:
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case SentimentLabel.NEGATIVE:
        return 'text-rose-700 bg-rose-50 border-rose-200';
      case SentimentLabel.NEUTRAL:
        return 'text-amber-700 bg-amber-50 border-amber-200';
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  const scorePercentage = Math.round(result.confidenceScore * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-1">Analysis Outcome</h3>
          <div className={`inline-flex items-center px-4 py-1.5 rounded-full border text-lg font-bold ${getSentimentColor(result.sentiment)}`}>
            {result.sentiment}
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-sm font-medium text-slate-500 mb-1">Confidence Score</span>
          <div className="flex items-center gap-3 w-full max-w-[200px]">
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-1000" 
                style={{ width: `${scorePercentage}%` }}
              />
            </div>
            <span className="text-lg font-bold text-slate-700 tabular-nums">{scorePercentage}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 11h.01M7 15h.01M13 7h.01M13 11h.01M13 15h.01M17 7h.01M17 11h.01M17 15h.01" />
            </svg>
            Key Indicators
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.keyIndicators.map((indicator, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium border border-slate-200"
              >
                {indicator}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Expert Explanation
          </h4>
          <p className="text-slate-600 leading-relaxed italic border-l-4 border-slate-200 pl-4">
            {result.explanation}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
