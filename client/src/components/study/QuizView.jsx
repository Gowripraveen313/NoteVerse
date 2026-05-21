import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Award, ClipboardList } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

const QuizView = ({ quiz, onGenerate, isLoading }) => {
  const [currentStep, setCurrentStep] = useState(0); // 0: start, 1: quiz, 2: results
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const { t } = useTranslation();

  if (!quiz || quiz.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-nv-muted text-center">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
          <ClipboardList size={32} className="opacity-20" />
        </div>
        <p className="mb-6">{t('study.empty_quiz')}</p>
        <button 
          onClick={onGenerate}
          disabled={isLoading}
          className="px-6 py-2 bg-nv-violet text-white font-bold rounded-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isLoading ? t('study.generating') : t('study.generate_quiz')}
        </button>
      </div>
    );
  }

  const handleStart = () => {
    setCurrentStep(1);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setUserAnswers([]);
  };

  const handleOptionSelect = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === quiz[currentIndex].correctAnswer;
    if (correct) setScore(score + 1);
    
    setIsAnswered(true);
    setUserAnswers([...userAnswers, { 
      questionIndex: currentIndex, 
      selected: selectedOption, 
      correct 
    }]);
  };

  const handleNext = () => {
    if (currentIndex < quiz.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setCurrentStep(2);
    }
  };

  // Start Screen
  if (currentStep === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6 text-center max-w-xl mx-auto">
        <div className="w-16 h-16 bg-nv-accent/10 text-nv-accent rounded-2xl flex items-center justify-center mb-6">
          <Award size={32} />
        </div>
        <h2 className="text-2xl font-display font-bold text-white mb-3">{t('study.ready_to_test')}</h2>
        <p className="text-nv-muted mb-8 leading-relaxed">
          {t('study.ready_to_test_desc', { count: quiz.length })}
        </p>
        <button 
          onClick={handleStart}
          className="px-8 py-3 bg-nv-accent text-nv-bg font-semibold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-nv-accent/20"
        >
          {t('study.start_quiz')}
        </button>
      </div>
    );
  }

  // Results Screen
  if (currentStep === 2) {
    const percentage = Math.round((score / quiz.length) * 100);
    return (
      <div className="max-w-2xl mx-auto py-8 px-6">
        <div className="glass-panel p-8 text-center mb-8 bg-gradient-to-b from-nv-accent/10 to-transparent">
          <h2 className="text-3xl font-display font-bold text-white mb-2">{t('study.quiz_complete')}</h2>
          <div className="text-5xl font-display font-black text-nv-accent mb-4">{percentage}%</div>
          <p className="text-nv-muted">{t('study.score', { score, total: quiz.length })}</p>
          
          <button 
            onClick={handleStart}
            className="mt-8 flex items-center gap-2 mx-auto px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors text-white"
          >
            <RotateCcw size={18} /> {t('study.retake_quiz')}
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-semibold text-lg text-white mb-4">{t('study.review_answers')}</h3>
          {quiz.map((q, idx) => {
            const userAnswer = userAnswers.find(ua => ua.questionIndex === idx);
            return (
              <div key={idx} className="glass-panel p-5 border-l-4" style={{ borderColor: userAnswer?.correct ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)' }}>
                <p className="text-white font-medium mb-3">{idx + 1}. {q.question}</p>
                <div className="text-sm text-nv-muted bg-white/5 p-3 rounded-lg mb-2">
                  <span className="text-white font-semibold">{t('study.answer')}:</span> {q.options[q.correctAnswer]}
                </div>
                {!userAnswer?.correct && (
                  <div className="text-sm text-red-400 p-1">
                    Your answer: {q.options[userAnswer?.selected]}
                  </div>
                )}
                <div className="text-xs text-nv-muted mt-2 italic">
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Quiz Screen
  const question = quiz[currentIndex];
  return (
    <div className="max-w-2xl mx-auto py-8 px-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="text-xs font-mono text-nv-accent bg-nv-accent/10 px-2 py-1 rounded text-uppercase">
            {t('study.question')} {currentIndex + 1} OF {quiz.length}
          </div>
        </div>
        <div className="h-2 w-32 bg-nv-border rounded-full overflow-hidden">
          <div 
            className="h-full bg-nv-accent transition-all duration-300" 
            style={{ width: `${((currentIndex + 1) / quiz.length) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-xl sm:text-2xl font-display font-semibold text-white mb-8 leading-snug">
        {question.question}
      </h2>

      <div className="space-y-3 mb-10">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionSelect(idx)}
            disabled={isAnswered}
            className={cn(
              "w-full text-left p-4 rounded-xl border flex items-start gap-4 transition-all duration-200",
              selectedOption === idx ? "border-nv-accent bg-nv-accent/5 ring-1 ring-nv-accent" : "border-nv-border hover:border-nv-muted bg-white/5",
              isAnswered && idx === question.correctAnswer && "border-green-500 bg-green-500/10 ring-1 ring-green-500",
              isAnswered && selectedOption === idx && idx !== question.correctAnswer && "border-red-500 bg-red-500/10 ring-1 ring-red-500",
              isAnswered && idx !== question.correctAnswer && selectedOption !== idx && "opacity-50"
            )}
          >
            <div className={cn(
               "w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold",
               selectedOption === idx ? "border-nv-accent bg-nv-accent text-nv-bg" : "border-nv-muted text-nv-muted"
            )}>
              {String.fromCharCode(65 + idx)}
            </div>
            <span className={cn(
              "text-nv-text",
              isAnswered && idx === question.correctAnswer && "text-green-400 font-medium",
              selectedOption === idx && !isAnswered && "text-white font-medium"
            )}>
              {option}
            </span>
            {isAnswered && idx === question.correctAnswer && <CheckCircle2 size={18} className="ml-auto text-green-500 shrink-0" />}
            {isAnswered && selectedOption === idx && idx !== question.correctAnswer && <XCircle size={18} className="ml-auto text-red-500 shrink-0" />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {isAnswered ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
               <h4 className="text-sm font-bold text-white mb-2">{t('study.explanation')}</h4>
               <p className="text-sm text-nv-muted leading-relaxed">{question.explanation}</p>
            </div>
            <button 
              onClick={handleNext}
              className="flex items-center justify-center gap-2 w-full py-4 bg-white text-nv-bg font-bold rounded-xl hover:bg-nv-accent hover:text-nv-bg transition-colors"
            >
              {t('study.next_question')} <ChevronRight size={20} />
            </button>
          </motion.div>
        ) : (
          <button 
            onClick={handleCheckAnswer}
            disabled={selectedOption === null}
            className="w-full py-4 bg-nv-accent/10 border border-nv-accent/30 text-nv-accent font-bold rounded-xl hover:bg-nv-accent hover:text-nv-bg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {t('study.check_answer')}
          </button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizView;
