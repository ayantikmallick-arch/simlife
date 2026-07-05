import React from 'react';
import { useGame } from '../lib/useGame';
import { Modal } from './ui/Shared';

export const MCQModal = () => {
  const { state, dispatch } = useGame();
  const mcq = state.mcqState;

  if (!mcq || !mcq.isActive || mcq.currentQuestionIndex >= mcq.questions.length) return null;

  const currentQ = mcq.questions[mcq.currentQuestionIndex];

  const handleAnswer = (index: number) => {
    dispatch({ 
      type: 'ANSWER_MCQ', 
      payload: { correct: index === currentQ.correctAnswer } 
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-popover border border-popover-border w-full max-w-md rounded-3xl p-6 shadow-2xl animate-in zoom-in duration-300">
        <div className="mb-6">
          <div className="flex justify-between items-center text-sm font-bold text-muted-foreground mb-4">
            <span>Pop Quiz!</span>
            <span>Question {mcq.currentQuestionIndex + 1} of {mcq.questions.length}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-6">
            <div 
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(mcq.currentQuestionIndex / mcq.questions.length) * 100}%` }}
            />
          </div>
          <h2 className="text-xl font-display font-bold leading-snug">
            {currentQ.question}
          </h2>
        </div>
        
        <div className="space-y-3">
          {currentQ.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className="w-full p-4 text-left rounded-xl border border-secondary-border bg-secondary hover:bg-secondary/80 hover:border-primary/50 transition-all active:scale-95 font-medium flex gap-4"
            >
              <span className="text-primary opacity-50">{['A', 'B', 'C', 'D'][i]}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
