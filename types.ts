
export enum SentimentLabel {
  POSITIVE = 'Positive',
  NEGATIVE = 'Negative',
  NEUTRAL = 'Neutral'
}

export interface AnalysisResult {
  sentiment: SentimentLabel;
  confidenceScore: number;
  keyIndicators: string[];
  explanation: string;
}

export interface HistoryItem extends AnalysisResult {
  id: string;
  inputText: string;
  timestamp: number;
}
