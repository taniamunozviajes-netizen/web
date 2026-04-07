import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const EditorContext = createContext();

export const useEditor = () => useContext(EditorContext);

export const EditorProvider = ({ children }) => {
  const [content, setContent] = useState({});
  const contentRef = useRef(content);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedElement, setSelectedElement] = useState(null);

  // Keep ref in sync so save always sends the latest state (avoids stale closure)
  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  // Load content and auth state on mount
  useEffect(() => {
    const init = async () => {
      try {
        // Fetch content
        const contentRes = await fetch('/api/content');
        if (contentRes.ok) {
          const data = await contentRes.json();
          setContent(data);
        }

        // Check auth
        const authRes = await fetch('/api/check-auth');
        if (authRes.ok) {
          const authData = await authRes.json();
          setIsAdmin(authData.isAuthenticated);
          
          // Auto-enable edit mode if coming from login
          const urlParams = new URLSearchParams(window.location.search);
          if (authData.isAuthenticated && urlParams.get('edit') === 'true') {
            setIsEditMode(true);
            // clean url without reload
            window.history.replaceState({}, document.title, window.location.pathname);
          }
        }
      } catch (error) {
        console.error("Error initializing editor context:", error);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const updateContent = (key, value) => {
    setContent(prev => {
      let prevVal = prev[key];
      
      // Normalize previous value
      if (typeof prevVal === 'string') {
        prevVal = { text: prevVal };
      } else if (prevVal === undefined || prevVal === null) {
        prevVal = {};
      }

      // If Visual Editor sends an object (like { text: "...", className: "..." })
      if (typeof value === 'object' && value !== null) {
        return {
          ...prev,
          [key]: { ...prevVal, ...value }
        };
      }
      
      // Fallback fallback
      return {
        ...prev,
        [key]: value
      };
    });
  };

  const saveChanges = async () => {
    try {
      const contentToSave = contentRef.current;
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(contentToSave)
      });
      if (!res.ok) throw new Error("Failed to save");
      alert("Changes saved successfully!");
    } catch (err) {
      alert("Error saving: " + err.message);
    }
  };

  const toggleEditMode = () => {
    if (isAdmin) {
      // Clear selection when toggling
      if (isEditMode) setSelectedElement(null);
      setIsEditMode(!isEditMode);
    }
  };

  const logout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setIsAdmin(false);
    setIsEditMode(false);
    setSelectedElement(null);
    window.location.href = '/';
  };

  return (
    <EditorContext.Provider value={{
      content,
      updateContent,
      isEditMode,
      toggleEditMode,
      isAdmin,
      saveChanges,
      logout,
      loading,
      selectedElement,
      setSelectedElement
    }}>
      {children}
    </EditorContext.Provider>
  );
};
