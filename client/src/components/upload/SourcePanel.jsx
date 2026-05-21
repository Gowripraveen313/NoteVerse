import React, { useState } from 'react';
import { UploadCloud, File, FileText, Image as ImageIcon, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import useNotebookStore from '../../store/useNotebookStore';
import useAIStore from '../../store/useAIStore';
import { cn, formatBytes, formatDate } from '../../lib/utils';
import axios from 'axios';

const FileDropzone = ({ onUploadSuccess }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { activeNotebook } = useNotebookStore();
  const { t } = useTranslation();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = async (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      await handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    if (!activeNotebook) return;
    const validMimeTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    const validExts = ['.pdf', '.docx', '.txt'];
    const fileExt = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    if (!validMimeTypes.includes(file.type) && !validExts.includes(fileExt)) {
      alert('Only PDF, DOCX, and TXT files are supported currently.');
      return;
    }
    setIsUploading(true);
    setUploadProgress(0);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('notebookId', activeNotebook._id);
    try {
      const res = await axios.post('/api/sources/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        }
      });
      onUploadSuccess(res.data);
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || 'File upload failed.';
      alert(`Upload Error: ${errorMsg}`);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="mb-6 relative">
      <form onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
        <input type="file" id="file-upload" className="hidden" accept=".pdf,.docx,.txt" onChange={handleChange} />
        <label htmlFor="file-upload" className={cn("flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all", isDragActive ? "border-nv-accent bg-nv-accent/5 scale-[1.02]" : "border-nv-border hover:bg-white/5 hover:border-nv-muted")}>
          {isUploading ? (
            <div className="flex flex-col items-center gap-3 w-full px-8">
              <span className="text-sm font-medium text-nv-accent">{t('common.generating')} {uploadProgress}%</span>
              <div className="w-full h-1.5 bg-[#1A1A1A] rounded-full overflow-hidden">
                <motion.div className="h-full bg-nv-accent" initial={{ width: 0 }} animate={{ width: `${uploadProgress}%` }} />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <UploadCloud className="w-8 h-8 mb-3 text-nv-muted group-hover:text-white transition-colors" />
              <p className="mb-1 text-sm text-nv-muted">
                <span className="font-semibold text-white">{t('source.click_to_upload')}</span> {t('source.drag_drop')}
              </p>
              <p className="text-xs text-nv-muted/70">{t('source.types')}</p>
            </div>
          )}
        </label>
      </form>
    </div>
  );
};

const SourceItem = ({ source }) => {
  const { deleteSource } = useNotebookStore();
  const [isDeleting, setIsDeleting] = useState(false);
  const { t } = useTranslation();

  const handleDelete = async () => {
    if (confirm('Are you sure you want to remove this source?')) {
      setIsDeleting(true);
      try {
        await deleteSource(source._id);
      } catch (e) {
        setIsDeleting(false);
      }
    }
  };

  const getIcon = () => {
    switch (source.type) {
      case 'pdf': return <File className="text-red-400" size={16} />;
      case 'docx': return <FileText className="text-blue-400" size={16} />;
      case 'txt': return <FileText className="text-gray-400" size={16} />;
      default: return <File size={16} />;
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ scale: 1.02 }} className={`p-3 rounded-lg border border-nv-border bg-[#111111] flex flex-col gap-2 group ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="p-2 rounded-md bg-[#1A1A1A] shrink-0">{getIcon()}</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate" title={source.name}>{source.name}</p>
          <p className="text-xs text-nv-muted flex gap-2">
            <span>{formatBytes(source.fileSize)}</span>
            <span>•</span>
            <span>{source.wordCount} words</span>
          </p>
        </div>
        <button onClick={handleDelete} className="text-nv-muted hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1" title={t('source.remove')}>
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
};

const SourcePanel = () => {
  const { activeSources, addSource, activeNotebook } = useNotebookStore();
  const { generateSummary } = useAIStore();
  const { t } = useTranslation();

  const handleUploadSuccess = (source) => {
    addSource(source);
    if (activeNotebook) {
      generateSummary(activeNotebook._id);
    }
  };

  return (
    <div className="h-full flex flex-col bg-nv-bg border-r border-nv-border w-[300px] shrink-0">
      <div className="p-4 border-b border-nv-border flex items-center justify-between bg-[#080808]/80 backdrop-blur-md z-10 sticky top-0">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <FileText size={16} className="text-nv-accent" />
          {t('nav.notes')}
        </h2>
        <span className="text-xs text-nv-muted bg-[#1A1A1A] px-2 py-0.5 rounded-full">{activeSources.length}</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
        <FileDropzone onUploadSuccess={handleUploadSuccess} />
        <div className="space-y-3 pb-20">
          <AnimatePresence>
            {activeSources.map(source => (
              <SourceItem key={source._id} source={source} />
            ))}
            {activeSources.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10 px-4">
                <div className="w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto mb-3">
                  <UploadCloud size={20} className="text-nv-muted" />
                </div>
                <p className="text-sm text-nv-muted">{t('source.no_sources')}<br/>{t('source.upload_desc')}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SourcePanel;
