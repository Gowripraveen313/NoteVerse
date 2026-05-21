import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Loader } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useNotebookStore from '../../store/useNotebookStore';
import { cn } from '../../lib/utils';

const emojis = ['📓', '🚀', '💡', '🧠', '💼', '🎓', '📝', '✨', '🔥', '🌟', '📁', '📊'];
const colors = ['#00D4FF', '#7B61FF', '#FF3366', '#00FF9D', '#FFD700', '#FF8C00', '#FF00FF', '#00FFFF'];

const CreateNotebookModal = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState(emojis[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { t } = useTranslation();

  const { createNotebook } = useNotebookStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    setError(null);
    try {
      await createNotebook({ title, description, emoji: selectedEmoji, color: selectedColor });
      setIsSubmitting(false);
      setTitle('');
      setDescription('');
      onClose();
    } catch (err) {
      setIsSubmitting(false);
      setError('Failed to create notebook. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-nv-surface border border-nv-border rounded-bento w-full max-w-md shadow-2xl relative overflow-hidden"
            >
              <div 
                className="absolute top-0 left-0 w-full h-1" 
                style={{ backgroundColor: selectedColor, boxShadow: `0 0 10px ${selectedColor}` }} 
              />
              
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-nv-muted hover:text-white transition-colors p-1"
              >
                <X size={20} />
              </button>

              <div className="p-6 md:p-8">
                <h2 className="text-2xl font-display font-bold mb-6">{t('notebook.create_title')}</h2>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex gap-4">
                    {/* Emoji Selector */}
                    <div className="flex flex-col gap-1.5 w-auto shrink-0">
                      <label className="text-sm text-nv-muted ml-1">{t('notebook.icon_label')}</label>
                      <div className="relative group">
                        <div className="w-12 h-12 bg-[#1A1A1A] border border-nv-border rounded-xl flex items-center justify-center text-2xl cursor-pointer hover:border-nv-accent transition-colors">
                          {selectedEmoji}
                        </div>
                        <div className="absolute top-full left-0 mt-2 bg-nv-bg border border-nv-border rounded-xl p-3 grid grid-cols-4 gap-2 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 w-48">
                          {emojis.map(e => (
                            <button
                              key={e}
                              type="button"
                              onClick={() => setSelectedEmoji(e)}
                              className={cn(
                                "w-8 h-8 flex items-center justify-center text-xl rounded-md hover:bg-white/10 transition-colors",
                                selectedEmoji === e && "bg-white/20"
                              )}
                            >
                              {e}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="flex flex-col gap-1.5 flex-1">
                      <label className="text-sm text-nv-muted ml-1">{t('notebook.title_label')}</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Physics 101"
                        required
                        className="w-full bg-[#1A1A1A] border border-nv-border rounded-xl py-3 px-4 text-white focus:outline-none focus:border-nv-accent transition-colors placeholder-nv-muted/50"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-nv-muted ml-1">{t('notebook.desc_label')}</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="What is this notebook about?"
                      rows={2}
                      className="w-full bg-[#1A1A1A] border border-nv-border rounded-xl py-3 px-4 text-white focus:outline-none focus:border-nv-accent transition-colors placeholder-nv-muted/50 resize-none"
                    />
                  </div>

                  {/* Color Selector */}
                  <div className="flex flex-col gap-2 mt-2">
                    <label className="text-sm text-nv-muted ml-1 mb-1">{t('notebook.color_label')}</label>
                    <div className="flex gap-3 flex-wrap">
                      {colors.map(c => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setSelectedColor(c)}
                          className={cn(
                            "w-8 h-8 rounded-full border-2 transition-all",
                            selectedColor === c ? "border-white scale-110" : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
                          )}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-xl font-medium text-nv-muted hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {t('common.cancel')}
                    </button>
                    <button
                      type="submit"
                      disabled={!title.trim() || isSubmitting}
                      className={cn(
                        "px-6 py-2.5 rounded-xl font-medium flex items-center justify-center transition-all",
                        (!title.trim() || isSubmitting)
                          ? "bg-[#1A1A1A] text-nv-muted cursor-not-allowed"
                          : "bg-white text-black hover:bg-gray-100"
                      )}
                    >
                      {isSubmitting ? <Loader size={18} className="animate-spin" /> : t('notebook.create_title')}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CreateNotebookModal;
