import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Download, FileText, Share2, Sparkles, LayoutList } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SummaryView = ({ content, onGenerate, isLoading }) => {
  const { t } = useTranslation();

  if (!content) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-nv-muted text-center">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
          <LayoutList size={32} className="opacity-20" />
        </div>
        <p className="mb-6">{t('study.empty_summary')}</p>
        <button 
          onClick={onGenerate}
          disabled={isLoading}
          className="px-6 py-2 bg-nv-accent text-nv-bg font-bold rounded-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isLoading ? t('study.generating') : t('study.generate_summary')}
        </button>
      </div>
    );
  }

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = "Summary.md";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-6 sm:px-12">
      <div className="flex items-center justify-between mb-8 border-b border-nv-border pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-nv-accent/10 text-nv-accent rounded-lg">
            <LayoutList size={20} />
          </div>
          <h2 className="text-2xl font-display font-bold text-white">{t('study.summaries')}</h2>
        </div>
        
        <div className="flex items-center gap-2">
           <button 
             onClick={handleDownload}
             className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors text-xs font-medium text-white"
           >
             <Download size={14} /> {t('common.download')}
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors text-xs font-medium text-white">
             <Share2 size={14} /> {t('common.share')}
           </button>
        </div>
      </div>

      <article className="prose prose-invert prose-nv max-w-none">
        <ReactMarkdown
          components={{
            h1: ({node, ...props}) => <h1 className="text-3xl font-display font-bold text-white mt-12 mb-6" {...props} />,
            h2: ({node, ...props}) => <h2 className="text-2xl font-display font-semibold text-nv-accent mt-10 mb-4 border-l-4 border-nv-accent pl-4" {...props} />,
            h3: ({node, ...props}) => <h3 className="text-xl font-display font-medium text-white mt-8 mb-3" {...props} />,
            p: ({node, ...props}) => <p className="text-nv-text leading-relaxed mb-4" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-2 mb-6 text-nv-text" {...props} />,
            ol: ({node, ...props}) => <ol className="list-decimal list-inside space-y-2 mb-6 text-nv-text" {...props} />,
            li: ({node, ...props}) => <li className="marker:text-nv-accent" {...props} />,
            strong: ({node, ...props}) => <strong className="text-white font-bold" {...props} />,
            blockquote: ({node, ...props}) => (
              <blockquote className="border-l-4 border-nv-violet bg-nv-violet/5 p-4 rounded-r-lg italic my-6" {...props} />
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </article>

      <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-nv-surface to-nv-bg border border-nv-border text-center">
        <Sparkles size={24} className="mx-auto text-nv-accent mb-4" />
        <h3 className="text-white font-display font-semibold mb-2">{t('study.dive_deeper')}</h3>
        <p className="text-nv-muted text-sm mb-6">{t('study.dive_deeper_desc')}</p>
        <div className="flex flex-wrap justify-center gap-2">
           {[t('study.suggested_1'), t('study.suggested_2'), t('study.suggested_3')].map((q, i) => (
             <button key={i} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-nv-muted hover:text-white transition-colors">
               "{q}"
             </button>
           ))}
        </div>
      </div>
    </div>
  );
};

export default SummaryView;
