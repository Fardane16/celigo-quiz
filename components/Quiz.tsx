import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { QUESTIONS } from '../lib/questions';

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleCheckbox = (qId: number, optIdx: number) => {
    setAnswers(prev => {
      const current = prev[qId] || [];
      const updated = current.includes(optIdx)
        ? current.filter(i => i !== optIdx)
        : [...current, optIdx];
      return { ...prev, [qId]: updated };
    });
  };

  const handleSubmit = () => {
    let correct = 0;
    QUESTIONS.forEach(q => {
      const userAnswers = answers[q.id] || [];
      const isCorrect = userAnswers.length === q.correct.length &&
        userAnswers.every(a => q.correct.includes(a));
      if (isCorrect) correct++;
    });
    setScore(correct);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const percentage = Math.round((score / QUESTIONS.length) * 100);
  const allAnswered = QUESTIONS.every(q => answers[q.id]?.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
            Celigo Quiz
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Test your knowledge on Celigo platform certification
          </p>
        </div>

        {/* Score Display */}
        {submitted && (
          <div className="mb-8 bg-white/70 backdrop-blur-md border border-gray-200/30 rounded-3xl p-6 sm:p-8 shadow-xl text-center animate-in fade-in">
            <div className="text-5xl sm:text-6xl font-bold text-gray-900 mb-2">
              {score}/{QUESTIONS.length}
            </div>
            <div className="text-lg sm:text-xl text-gray-700 mb-2">
              {percentage}% Correct
            </div>
            <div className="text-sm sm:text-base text-gray-600 mb-6">
              {percentage >= 80 && "🎉 Excellent! You passed!"}
              {percentage >= 60 && percentage < 80 && "👍 Good job! Keep practicing!"}
              {percentage < 60 && "📚 Keep studying and try again!"}
            </div>
            <button
              onClick={handleReset}
              className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl px-6 py-2 font-semibold text-gray-900 hover:bg-white/90 transition flex items-center gap-2 mx-auto text-sm sm:text-base"
            >
              <RotateCcw size={18} /> Try Again
            </button>
          </div>
        )}

        {/* Progress Bar */}
        {!submitted && (
          <div className="mb-8 bg-white/70 backdrop-blur-md border border-gray-200/30 rounded-2xl p-4 shadow-xl">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-900">Progress</span>
              <span className="text-sm text-gray-600">
                {Object.keys(answers).length}/{QUESTIONS.length} answered
              </span>
            </div>
            <div className="w-full bg-gray-200/50 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-gray-600 to-gray-800 h-2 rounded-full transition-all duration-300"
                style={{
                  width: Object.keys(answers).length > 0 
                    ? ((Object.keys(answers).length / QUESTIONS.length) * 100) + '%'
                    : '0%'
                }}
              />
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-6">
          {QUESTIONS.map((q, idx) => {
            const userAnswers = answers[q.id] || [];
            const isCorrect = submitted && userAnswers.length === q.correct.length &&
              userAnswers.every(a => q.correct.includes(a));
            const isWrong = submitted && !isCorrect;

            let borderClass = 'border-gray-200/30 hover:border-gray-300/50';
            let bgClass = 'bg-white/70';
            
            if (submitted) {
              if (isCorrect) {
                borderClass = 'border-green-400/50';
                bgClass = 'bg-green-50/50';
              } else if (isWrong) {
                borderClass = 'border-red-400/50';
                bgClass = 'bg-red-50/50';
              }
            }

            return (
              <div
                key={q.id}
                className={`${bgClass} backdrop-blur-md border rounded-2xl p-4 sm:p-6 shadow-xl transition ${borderClass}`}
              >
                <div className="flex items-start gap-3 sm:gap-4 mb-4">
                  <span className="text-lg font-bold text-gray-900 min-w-fit">Q{idx + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-base sm:text-lg font-semibold text-gray-900 break-words">
                      {q.question}
                    </p>
                  </div>
                  {submitted && (
                    <div className="min-w-fit">
                      {isCorrect ? (
                        <CheckCircle2 className="text-green-600" size={24} />
                      ) : (
                        <XCircle className="text-red-600" size={24} />
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-3 ml-0 sm:ml-12">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userAnswers.includes(optIdx);
                    const isCorrectOption = q.correct.includes(optIdx);
                    const showGreen = submitted && isCorrectOption;

                    let optionBgClass = 'hover:bg-gray-100/50';
                    let optionBorderClass = '';
                    
                    if (showGreen) {
                      optionBgClass = 'bg-green-200/60';
                      optionBorderClass = 'border border-green-400/50';
                    } else if (isSelected && isWrong && !isCorrectOption) {
                      optionBgClass = 'bg-red-200/60';
                      optionBorderClass = 'border border-red-400/50';
                    } else if (isSelected) {
                      optionBgClass = 'bg-gray-200/60';
                      optionBorderClass = 'border border-gray-400/50';
                    }

                    return (
                      <label
                        key={optIdx}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${optionBgClass} ${optionBorderClass}`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => !submitted && handleCheckbox(q.id, optIdx)}
                          disabled={submitted}
                          className="w-5 h-5 cursor-pointer"
                        />
                        <span className={`font-medium text-sm sm:text-base ${showGreen ? 'text-green-900' : 'text-gray-900'}`}>
                          {opt}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Submit Button */}
        {!submitted && (
          <div className="mt-8 text-center">
            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className={allAnswered
                ? 'px-8 py-3 font-bold text-lg rounded-xl transition shadow-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 text-gray-900 hover:bg-white/90'
                : 'px-8 py-3 font-bold text-lg rounded-xl transition shadow-xl bg-gray-400/50 backdrop-blur-sm border border-gray-300/30 text-gray-600 cursor-not-allowed'
              }
            >
              {allAnswered ? 'Submit Quiz' : 'Answer all questions to submit'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
