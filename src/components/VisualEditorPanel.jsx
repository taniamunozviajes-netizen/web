import React, { useState } from 'react';
import { useEditor } from '../context/EditorContext';

const VisualEditorPanel = () => {
  const { isEditMode, selectedElement, content, updateContent, setSelectedElement } = useEditor();
  const [activeTab, setActiveTab] = useState('EDIT');
  const [openSections, setOpenSections] = useState({
    text: true,
    html: false,
    classes: false,
    image: false,
    padding: false,
    margin: false
  });

  if (!isEditMode || !selectedElement) return null;

  // Get current data for selected element
  const key = typeof selectedElement === 'string' ? selectedElement : selectedElement.key;
  const elementData = content[key] || {};
  
  // Backwards compatibility: if it's a primitive string, treat it as text
  const isLegacyString = typeof elementData === 'string';
  const textValue = isLegacyString ? elementData : (elementData.text !== undefined ? elementData.text : (selectedElement.defaultText || ''));
  const classesValue = isLegacyString ? '' : (elementData.className || '');
  const tagValue = isLegacyString ? '' : (elementData.tag || (selectedElement.defaultTag || 'span'));
  const imageUrl = isLegacyString ? '' : (elementData.src || (selectedElement.defaultSrc || ''));

  const handleChange = (field, value) => {
    updateContent(key, { [field]: value });
  };

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="fixed top-24 right-8 w-[340px] z-[9999] bg-[#111111]/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] font-sans text-sm shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5 cursor-move">
        <div className="flex items-center gap-2">
          <span className="text-white/80 font-semibold tracking-wide">{tagValue || 'Elemento'}</span>
          <div className="flex bg-black/40 rounded-lg p-0.5 border border-white/5">
            <button 
              onClick={() => setActiveTab('EDIT')}
              className={`px-3 py-1 text-[10px] font-bold tracking-wider rounded-md transition-all ${activeTab === 'EDIT' ? 'bg-indigo-500 text-white' : 'text-white/40 hover:text-white/80'}`}
            >
              EDITAR
            </button>
            <button 
              onClick={() => setActiveTab('PROMPT')}
              className={`px-3 py-1 text-[10px] font-bold tracking-wider rounded-md transition-all ${activeTab === 'PROMPT' ? 'bg-indigo-500 text-white' : 'text-white/40 hover:text-white/80'}`}
            >
              PROMPT
            </button>
            <button 
              onClick={() => setActiveTab('CODE')}
              className={`px-3 py-1 text-[10px] font-bold tracking-wider rounded-md transition-all ${activeTab === 'CODE' ? 'bg-indigo-500 text-white' : 'text-white/40 hover:text-white/80'}`}
            >
              CÓDIGO
            </button>
          </div>
        </div>
        <button onClick={() => setSelectedElement(null)} className="text-white/40 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {activeTab === 'EDIT' && (
          <>
            <div className="flex items-center gap-2 mb-2">
              <button className="flex-1 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors">
                AUTO
              </button>
              <button className="flex-1 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors">
                MD
              </button>
              <span className="text-[10px] text-white/40 ml-auto flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                Punto de quiebre auto
              </span>
            </div>

            {/* Accordion: Text Content */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/20">
              <button onClick={() => toggleSection('text')} className="w-full flex items-center justify-between p-3 text-white/80 hover:bg-white/5 transition-colors">
                <span className="text-xs font-medium tracking-wide">Contenido de texto</span>
                <svg className={`w-4 h-4 transition-transform ${openSections.text ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {openSections.text && (
                <div className="p-3 pt-0 border-t border-white/5">
                  <textarea 
                    value={textValue}
                    onChange={(e) => handleChange('text', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white/90 text-sm focus:outline-none focus:border-indigo-500 transition-colors min-h-[80px]"
                    placeholder="Escribe el texto..."
                  />
                </div>
              )}
            </div>

            {/* Accordion: Image Source */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/20">
              <button onClick={() => toggleSection('image')} className="w-full flex items-center justify-between p-3 text-white/80 hover:bg-white/5 transition-colors">
                <span className="text-xs font-medium tracking-wide">Origen de imagen</span>
                <svg className={`w-4 h-4 transition-transform ${openSections.image ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {openSections.image && (
                <div className="p-3 pt-0 border-t border-white/5">
                  <input 
                    type="text"
                    value={imageUrl}
                    onChange={(e) => handleChange('src', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white/90 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="https://..."
                  />
                </div>
              )}
            </div>

            {/* Accordion: Tailwind Classes */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/20">
              <button onClick={() => toggleSection('classes')} className="w-full flex items-center justify-between p-3 text-white/80 hover:bg-white/5 transition-colors">
                <span className="text-xs font-medium tracking-wide">Clases Tailwind</span>
                <svg className={`w-4 h-4 transition-transform ${openSections.classes ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {openSections.classes && (
                <div className="p-3 pt-0 border-t border-white/5 flex flex-col gap-2">
                  <textarea 
                    value={classesValue}
                    onChange={(e) => handleChange('className', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white/90 text-sm focus:outline-none focus:border-indigo-500 transition-colors font-mono min-h-[80px]"
                    placeholder="text-xl font-bold text-white..."
                  />
                  <div className="flex gap-2">
                     <button onClick={() => handleChange('className', classesValue + 'text-center ')} className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-xs text-white/60">Centro</button>
                     <button onClick={() => handleChange('className', classesValue + 'font-bold ')} className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-xs text-white/60">Negrita</button>
                     <button onClick={() => handleChange('className', classesValue + 'text-indigo-500 ')} className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-xs text-indigo-400">Color</button>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion: HTML Tag */}
            <div className="border border-white/10 rounded-xl overflow-hidden bg-black/20">
              <button onClick={() => toggleSection('html')} className="w-full flex items-center justify-between p-3 text-white/80 hover:bg-white/5 transition-colors">
                <span className="text-xs font-medium tracking-wide">Elemento HTML</span>
                <svg className={`w-4 h-4 transition-transform ${openSections.html ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {openSections.html && (
                <div className="p-3 pt-0 border-t border-white/5">
                  <select 
                    value={tagValue || 'span'}
                    onChange={(e) => handleChange('tag', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white/90 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="span">span</option>
                    <option value="p">p</option>
                    <option value="h1">h1</option>
                    <option value="h2">h2</option>
                    <option value="h3">h3</option>
                    <option value="div">div</option>
                    <option value="a">a (enlace)</option>
                    <option value="img">img</option>
                  </select>
                </div>
              )}
            </div>
            
            <style jsx>{`
              .custom-scrollbar::-webkit-scrollbar {
                width: 4px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: transparent;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background: rgba(255, 255, 255, 0.1);
                border-radius: 4px;
              }
            `}</style>

          </>
        )}
        
        {activeTab === 'PROMPT' && (
          <div className="text-white/60 text-xs p-4 text-center">
            Editor por prompt con IA próximamente.
          </div>
        )}

        {activeTab === 'CODE' && (
          <div className="text-white/60 text-xs p-4 text-center">
            Editor de código JSON próximamente.
          </div>
        )}
      </div>
    </div>
  );
};

export default VisualEditorPanel;
