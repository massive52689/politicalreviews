
import React, { useState, useCallback } from 'react';
import { AnalysisResult, HistoryItem } from './types';
import { analyzePoliticalSentiment } from './services/geminiService';
import AnalysisForm from './components/AnalysisForm';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzePoliticalSentiment(text);
      setCurrentResult(result);
      
      const newHistoryItem: HistoryItem = {
        ...result,
        id: crypto.randomUUID(),
        inputText: text,
        timestamp: Date.now()
      };
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 5));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const clearCurrent = () => setCurrentResult(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-600 rounded-2xl mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">PolitiSent</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Academic-grade sentiment analysis for political texts. Objective, unbiased, and data-driven NLP insights.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12">
        {/* Main Analysis Section */}
        <section className="bg-white border border-slate-200 rounded-3xl shadow-xl p-8 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-2">New Analysis</h2>
            <p className="text-slate-500 text-sm">Provide text for classification. The model focuses on sentiment, not content opinion.</p>
          </div>

          <AnalysisForm onAnalyze={handleAnalyze} isLoading={loading} />

          {error && (
            <div className="mt-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center gap-3 animate-pulse">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {currentResult && (
            <div className="mt-12 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-slate-800">Current Findings</h2>
                <button 
                  onClick={clearCurrent}
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Clear Results
                </button>
              </div>
              <ResultDisplay result={currentResult} />
            </div>
          )}
        </section>

        {/* History Section */}
        {history.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">Recent Analysis History</h2>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Last 5 Sessions</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {history.map((item) => (
                <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                      item.sentiment === 'Positive' ? 'text-emerald-600 border-emerald-100 bg-emerald-50' : 
                      item.sentiment === 'Negative' ? 'text-rose-600 border-rose-100 bg-rose-50' : 
                      'text-amber-600 border-amber-100 bg-amber-50'
                    }`}>
                      {item.sentiment}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm line-clamp-3 mb-4 font-medium italic">
                    "{item.inputText}"
                  </p>
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase">
                    <span>Confidence</span>
                    <span className="text-slate-700">{Math.round(item.confidenceScore * 100)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <footer className="mt-20 py-8 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} PolitiSent Research Tools. Built for objective linguistic analysis.</p>
        <p className="mt-1">Powered by Gemini AI Technology.</p>
      </footer>
    </div>
  );
};

export default App;
