import React from 'react';
import { useEditor } from '../context/EditorContext';
import VisualEditorPanel from './VisualEditorPanel';

const EditorToolbar = () => {
  const { isEditMode, toggleEditMode, saveChanges, isAdmin, logout } = useEditor();

  if (!isAdmin) return null;

  return (
    <>
      {/* Premium Top Editor Navbar */}
      <div 
        className={`fixed top-0 left-0 w-full z-[9999] transition-transform duration-500 flex items-center justify-between px-4 h-14 bg-[#111111] text-white border-b border-white/10 ${isEditMode ? 'translate-y-0' : '-translate-y-full'}`}
      >
        {/* Left: View Modes */}
        <div className="flex items-center gap-4">
          <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
            <button className="px-3 py-1 text-xs font-semibold text-white/50 hover:text-white transition-colors">Vista previa</button>
            <button className="px-3 py-1 text-xs font-semibold bg-white/10 text-white rounded shadow-sm">Diseño</button>
            <button className="px-3 py-1 text-xs font-semibold text-white/50 hover:text-white transition-colors">Código</button>
          </div>
          <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10 transition-colors">
            <svg className="w-3 h-3 text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>

        {/* Center: Global styling tools */}
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white/70 transition-colors">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            Fuentes
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white/70 transition-colors">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
            Colores
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white/70 transition-colors">
             <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            Recursos
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-blue-600 rounded-lg p-0.5 overflow-hidden">
             <button onClick={saveChanges} className="px-4 py-1.5 text-xs font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
               <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>
               Guardar
             </button>
             <div className="w-px h-4 bg-white/20"></div>
             <button className="px-2 py-1.5 hover:bg-white/10 transition-colors"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg></button>
             <div className="w-px h-4 bg-white/20"></div>
             <button className="px-2 py-1.5 hover:bg-white/10 transition-colors"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6"/></svg></button>
             <div className="w-px h-4 bg-white/20"></div>
             <button onClick={toggleEditMode} className="px-2 py-1.5 hover:bg-red-500/80 transition-colors"><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg></button>
          </div>

          <div className="h-6 w-px bg-white/10"></div>
          
          <button className="text-xs font-medium text-white/70 hover:text-white transition-colors flex items-center gap-2">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
            Invitar
          </button>
          <button className="text-xs font-medium text-white/70 hover:text-white transition-colors flex items-center gap-2">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Exportar
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg text-xs font-semibold shadow-lg transition-colors flex items-center gap-2">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
            Publicar
          </button>
          <button onClick={logout} className="ml-2 text-white/40 hover:text-red-400">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          </button>
        </div>
      </div>

      {/* Entry point toggle: Only show when NOT in edit mode */}
      {!isEditMode && (
        <button 
          onClick={toggleEditMode}
          className="fixed bottom-6 right-6 z-[9000] bg-[#111111] hover:bg-[#222222] border border-white/10 text-white px-4 py-3 rounded-2xl font-medium shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] transition-all flex items-center gap-3 group"
        >
          <div className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-colors">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </div>
          <span className="text-sm">Abrir Editor Visual</span>
        </button>
      )}

      {/* Floating Panel renders here when in edit mode */}
      <VisualEditorPanel />
    </>
  );
};

export default EditorToolbar;
