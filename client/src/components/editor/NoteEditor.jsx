import React, { useState, useEffect, useCallback } from 'react';
import { Save, Tag, Pin, CheckCircle2, ChevronDown, FileText, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import useNotebookStore from '../../store/useNotebookStore';
import { cn } from '../../lib/utils';
import axios from 'axios';
import { bentoCardVariants } from '../../lib/motion';

// Debounce hook
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => { setDebouncedValue(value); }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const NoteEditor = () => {
  const { activeNotes, activeNotebook, addNote, updateNote, deleteNote } = useNotebookStore();
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const debouncedContent = useDebounce(content, 1000);
  const debouncedTitle = useDebounce(title, 1000);

  // Set initial active note
  useEffect(() => {
    if (activeNotes.length > 0 && !activeNoteId) {
      setActiveNoteId(activeNotes[0]._id);
    }
  }, [activeNotes, activeNoteId]);

  // Load active note data
  useEffect(() => {
    if (activeNoteId) {
      const note = activeNotes.find(n => n._id === activeNoteId);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setLastSaved(new Date());
      }
    } else {
      setTitle('');
      setContent('');
    }
  }, [activeNoteId]); // Removed activeNotes dependency so it doesn't refire on save and pull old data during transitions

  // Auto-save logic
  useEffect(() => {
    const saveNote = () => {
      if (!activeNoteId || !activeNotebook) return;
      
      const note = activeNotes.find(n => n._id === activeNoteId);
      if (!note) return;

      // Prevent bleed-over when switching notes: only run save if debounced values match current input state
      if (title !== debouncedTitle || content !== debouncedContent) return;

      // Don't save if there isn't actually a change from what's in the store
      if (note.title === debouncedTitle && note.content === debouncedContent) return;
      
      // Delay save to prevent glitching immediate saves
      const saveTimer = setTimeout(async () => {
        setIsSaving(true);
        try {
          await updateNote(activeNoteId, { title: debouncedTitle, content: debouncedContent });
          setLastSaved(new Date());
        } catch (e) {
          console.error("Auto-save failed", e);
        } finally {
          setIsSaving(false);
        }
      }, 500); // 500ms debounce before hitting backend API
      
      return () => clearTimeout(saveTimer);
    };

    const cleanup = saveNote();
    return () => { if (cleanup) cleanup(); };
  }, [debouncedTitle, debouncedContent, activeNoteId, activeNotebook, updateNote]);

  const handleCreateNew = async () => {
    if (!activeNotebook) return;
    
    // Check if an empty untitled note already exists to prevent duplicates
    const existingEmptyNote = activeNotes.find(n => 
      n.title === 'Untitled Note' && 
      (!n.content || n.content.trim() === '')
    );

    if (existingEmptyNote) {
      setActiveNoteId(existingEmptyNote._id);
      return;
    }

    // Clear local state immediately so no existing data bleeds over
    setTitle('Untitled Note');
    setContent('');
    
    try {
      const newNote = await addNote({
        notebookId: activeNotebook._id,
        title: 'Untitled Note',
        content: ''
      });
      setActiveNoteId(newNote._id);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteNote = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      await deleteNote(id);
      if (activeNoteId === id) {
        // If we deleted the active note, switch to the first available note or null
        const remainingNotes = activeNotes.filter(n => n._id !== id);
        if (remainingNotes.length > 0) {
          setActiveNoteId(remainingNotes[0]._id);
        } else {
          setActiveNoteId(null);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTogglePin = async (id, currentPinState) => {
    try {
      await updateNote(id, { isPinned: !currentPinState });
    } catch (e) {
      console.error(e);
    }
  };

  if (!activeNotebook) return null;

  return (
    <div className="flex-1 h-full flex flex-col bg-nv-surface/30 relative">
      
      {/* Editor Top Bar */}
      <div className="h-14 border-b border-nv-border px-6 flex items-center justify-between bg-[#080808]/50 backdrop-blur-sm z-10 shrink-0">
        
        {/* Document Selector Dropdown (Simplified) */}
        <div className="flex items-center gap-4">
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2 hover:bg-white/5 py-1.5 px-3 rounded-lg transition-colors">
              <span className="font-medium text-white max-w-[200px] truncate">
                {activeNotes.find(n => n._id === activeNoteId)?.title || 'No Note Selected'}
              </span>
              <ChevronDown size={14} className="text-nv-muted" />
            </div>
            
            {/* Note Picker Menu */}
            <div className="absolute top-full left-0 mt-1 w-64 bg-nv-bg border border-nv-border rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2 z-50">
               <button 
                  onClick={handleCreateNew}
                  className="w-full text-left px-3 py-2 text-sm text-nv-accent hover:bg-white/5 rounded-lg mb-2 font-medium"
               >
                 + Create New Note
               </button>
               
               <div className="max-h-60 overflow-y-auto pr-1 relative">
                 <div className="px-2 mb-2 sticky top-0 bg-nv-bg pb-2 z-10 pt-1">
                   <input
                     type="text"
                     placeholder="Search notes..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="w-full bg-[#1A1A1A] border border-nv-border rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-nv-accent"
                     onClick={(e) => e.stopPropagation()}
                   />
                 </div>
                  {activeNotes
                   .filter(note => note.title.toLowerCase().includes(searchQuery.toLowerCase()))
                   .map(note => (
                   <div
                     key={note._id}
                     onClick={() => setActiveNoteId(note._id)}
                     className={cn(
                       "w-full text-left px-3 py-2 text-sm rounded-lg flex items-center justify-between mb-1 text-nv-muted hover:text-white hover:bg-white/5 cursor-pointer group/item",
                       activeNoteId === note._id && "bg-white/10 text-white font-medium"
                     )}
                   >
                     <span className="truncate pr-2">{note.title}</span>
                     <div className="flex items-center gap-2">
                       {note.isPinned && <Pin size={12} className="text-nv-accent shrink-0" />}
                       <button
                         onClick={(e) => handleDeleteNote(e, note._id)}
                         className="opacity-0 group-hover/item:opacity-100 p-1 hover:text-red-400 transition-all"
                         title="Delete Note"
                       >
                         <Trash2 size={12} />
                       </button>
                     </div>
                   </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Save Status / Actions */}
        <div className="flex items-center gap-4 text-xs text-nv-muted">
          {isSaving ? (
            <span className="flex items-center gap-1.5">
              <div className="w-3 h-3 border-2 border-nv-accent border-r-transparent rounded-full animate-spin" />
              Saving...
            </span>
          ) : lastSaved ? (
            <span className="flex items-center gap-1.5 text-green-400">
              <CheckCircle2 size={14} />
              Saved
            </span>
          ) : null}

          {activeNoteId && (
            <button 
              onClick={() => {
                const note = activeNotes.find(n => n._id === activeNoteId);
                if (note) handleTogglePin(note._id, note.isPinned);
              }}
              className={cn(
                "p-1.5 rounded-md hover:bg-white/10 transition-colors",
                activeNotes.find(n => n._id === activeNoteId)?.isPinned ? "text-nv-accent bg-nv-accent/10" : ""
              )}
              title="Pin Note"
            >
              <Pin size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Main Editor Area */}
      {activeNoteId ? (
        <div className="flex-1 overflow-y-auto p-8 md:px-16 scrollbar-hide flex flex-col items-center">
          <div className="w-full max-w-3xl flex flex-col h-full gap-6">
            
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note Title"
              className="text-4xl font-display font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-nv-muted/30"
            />
            
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start typing your notes here. You can also ask AI to generate notes for you in the side panel."
              className="flex-1 w-full bg-transparent border-none focus:outline-none focus:ring-0 text-nv-text resize-none text-base leading-relaxed placeholder-nv-muted/30 pb-32"
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-nv-muted opacity-60">
          <FileText size={48} className="mb-4 text-nv-border" />
          <p>No note selected.</p>
          <button 
            onClick={handleCreateNew}
            className="mt-4 text-nv-accent hover:text-white transition-colors"
          >
            Create one now
          </button>
        </div>
      )}
    </div>
  );
};

export default NoteEditor;
