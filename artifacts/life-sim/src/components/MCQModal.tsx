import React from 'react';
import { useGame } from '../lib/useGame';

export const MCQModal = () => {
  const { state, dispatch } = useGame();
  const mcq = state.mcqState;

  if (!mcq) return null;

  // Results screen — all questions answered
  if (mcq.currentQuestionIndex >= mcq.questions.length) {
    const score = mcq.correctAnswers;
    const total = mcq.questions.length;
    const pct = Math.round((score / total) * 100);
    const passed = score >= 3; // ≥ 50%

    const label = score === 5 ? 'Perfect! 🌟' : score === 4 ? 'Great work! 👏' : score === 3 ? 'Just passed 😅' : score === 2 ? 'Failed 😬' : score === 1 ? 'Ouch 😔' : 'Oops! 💀';
    const barColor = passed ? 'bg-green-500' : 'bg-red-500';
    const textColor = passed ? 'text-green-400' : 'text-red-400';

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <div className="bg-popover border border-popover-border w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in zoom-in duration-300 text-center">
          <div className="text-5xl mb-4">{passed ? '🎉' : '💔'}</div>
          <h2 className="text-2xl font-display font-bold mb-1">{label}</h2>
          <p className={`text-4xl font-black mt-4 mb-2 ${textColor}`}>{score}/{total}</p>
          <p className="text-muted-foreground text-sm mb-6">{pct}% — {passed ? 'Passed ✅' : 'Failed ❌ (need ≥ 50%)'}</p>

          {/* Score bar */}
          <div className="w-full h-3 bg-secondary rounded-full overflow-hidden mb-6">
            <div className={`h-full ${barColor} transition-all duration-700`} style={{ width: `${pct}%` }} />
          </div>

          <div className={`text-sm font-medium mb-6 ${passed ? 'text-green-400' : 'text-red-400'}`}>
            {passed
              ? score === 5 ? 'Your GPA jumped up significantly!' : score === 4 ? 'Nice GPA boost!' : 'Small GPA boost — study harder next year.'
              : score === 2 ? 'GPA dropped. Hit the books.' : 'Big GPA drop. You really need to study more.'}
          </div>

          <button
            onClick={() => dispatch({ type: 'CLOSE_MCQ' })}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base active:scale-95 transition-transform"
          >
            Got it
          </button>
        </div>
      </div>
    );
  }

  // Question screen
  const currentQ = mcq.questions[mcq.currentQuestionIndex];
  const handleAnswer = (index: number) => {
    dispatch({ type: 'ANSWER_MCQ', payload: { correct: index === currentQ.correctAnswer } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-popover border border-popover-border w-full max-w-md rounded-3xl p-6 shadow-2xl animate-in zoom-in duration-300">
        <div className="mb-6">
          <div className="flex justify-between items-center text-sm font-bold text-muted-foreground mb-3">
            <span>📖 Study Session</span>
            <span>{mcq.currentQuestionIndex + 1} / {mcq.questions.length}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-5">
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
