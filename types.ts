export interface QuizStepData {
    id: number;
    type: 'Prediction' | 'Concept' | 'Bug' | 'Boss';
    question: string;
    codeDisplay: string;
    options: string[];
    correctId: number;
    explanation: string;
}

export interface HistoryState {
    html: string;
    image: string | null;
    time: number;
    reason: string;
}

// Declare window globals for CDN libraries
declare global {
    interface Window {
        THREE: any;
    }
}