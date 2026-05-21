import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

const FlashcardDeck = ({ flashcards, onGenerate, isLoading }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);
  const { t } = useTranslation();

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-nv-muted text-center">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
          <RotateCcw size={32} className="opacity-20" />
        </div>
        <p className="mb-6">{t('study.empty_flashcards')}</p>
        <button 
          onClick={onGenerate}
          disabled={isLoading}
          className="px-6 py-2 bg-nv-accent text-nv-bg font-bold rounded-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isLoading ? t('study.generating') : t('study.generate_flashcards')}
        </button>
      </div>
    );
  }

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setDirection(1);
      setIsFlipped(false);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setIsFlipped(false);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const currentCard = flashcards[currentIndex];

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9
    })
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto p-4 sm:p-8">
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-nv-border rounded-full mb-8 overflow-hidden">
        <motion.div 
          className="h-full bg-nv-accent"
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-between w-full mb-4 text-sm text-nv-muted">
        <span>{t('study.card_of', { current: currentIndex + 1, total: flashcards.length })}</span>
        <button 
          onClick={() => { setCurrentIndex(0); setIsFlipped(false); }}
          className="flex items-center gap-1 hover:text-white transition-colors"
        >
          <RotateCcw size={14} /> {t('study.reset')}
        </button>
      </div>

      {/* Card Container */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] perspective-1000">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div className={cn(
              "relative w-full h-full transition-all duration-500 preserve-3d",
              isFlipped && "rotate-y-180"
            )}>
              {/* Front */}
              <div className="absolute inset-0 backface-hidden glass-panel flex flex-col items-center justify-center p-8 text-center border-2 border-nv-border hover:border-nv-accent/30 transition-colors">
                <span className="text-xs font-mono text-nv-accent mb-4 uppercase tracking-widest">{t('study.question')}</span>
                <h3 className="text-xl sm:text-2xl font-display font-medium text-white">{currentCard.front}</h3>
                <p className="absolute bottom-4 text-xs text-nv-muted">{t('study.click_to_flip')}</p>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel flex flex-col items-center justify-center p-8 text-center border-2 border-nv-accent/30 bg-nv-accent/5">
                <span className="text-xs font-mono text-nv-violet mb-4 uppercase tracking-widest">{t('study.answer')}</span>
                <p className="text-lg sm:text-xl text-nv-text leading-relaxed">{currentCard.back}</p>
                <p className="absolute bottom-4 text-xs text-nv-muted">{t('study.click_to_flip_back')}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center gap-6 mt-8">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-3 rounded-full glass-button disabled:opacity-30 disabled:cursor-not-allowed group"
        >
          <ChevronLeft className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
        
        <div className="text-sm font-medium text-white px-4 py-2 bg-white/5 rounded-lg border border-white/10">
          {currentIndex + 1} / {flashcards.length}
        </div>

        <button 
          onClick={handleNext}
          disabled={currentIndex === flashcards.length - 1}
          className="p-3 rounded-full glass-button disabled:opacity-30 disabled:cursor-not-allowed group"
        >
          <ChevronRight className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default FlashcardDeck;
