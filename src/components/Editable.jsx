import React, { useRef, useEffect } from 'react';
import { useEditor } from '../context/EditorContext';

const Editable = ({ 
  contentKey, 
  as: DefaultComponent = 'span', 
  defaultText = 'Text', 
  className = '', 
  type = 'text', 
  ...props 
}) => {
  const { content, isEditMode, selectedElement, setSelectedElement } = useEditor();
  const elementRef = useRef(null);

  // Get current data
  const elementData = content[contentKey];
  const isLegacyString = typeof elementData === 'string' || typeof elementData === 'undefined';
  
  // Extract values
  const textValue = isLegacyString 
    ? (elementData !== undefined ? elementData : defaultText) 
    : (elementData.text !== undefined ? elementData.text : defaultText);
  
  const customClasses = isLegacyString ? '' : (elementData.className || '');
  const customTag = isLegacyString ? '' : (elementData.tag || '');
  const imageUrl = isLegacyString ? '' : (elementData.src || '');

  const Component = (customTag && customTag !== '') ? customTag : DefaultComponent;
  const isSelected = selectedElement === contentKey || selectedElement?.key === contentKey;

  // Handle click to select
  const handleClick = (e) => {
    if (!isEditMode) return;
    
    e.stopPropagation(); // prevent parent selectables from firing
    if (props.href) e.preventDefault(); // prevent navigation
    
    setSelectedElement({
      key: contentKey,
      defaultText: textValue,
      defaultTag: Component,
      defaultSrc: imageUrl || props.src || ''
    });
  };

  // Special handling for edit mode styling
  // Matches premium visualization requirement: bounding boxes on hover/select
  const baseEditClasses = isEditMode ? 'transition-all duration-200 ' : '';
  const hoverEditClasses = isEditMode && !isSelected ? 'hover:outline hover:outline-2 hover:outline-indigo-500/50 hover:bg-indigo-500/10 cursor-pointer overflow-hidden rounded-sm ' : '';
  const selectedEditClasses = isSelected ? 'outline outline-2 outline-emerald-500 outline-offset-2 ring-4 ring-emerald-500/20 bg-emerald-500/5 relative z-50 ' : '';
  
  const finalClassName = `${className} ${customClasses} ${baseEditClasses} ${hoverEditClasses} ${selectedEditClasses}`.trim();

  if (type === 'image' || Component === 'img') {
    const srcValue = imageUrl || (props.src || '');
    return (
      <img
        ref={elementRef}
        src={srcValue}
        className={finalClassName}
        onClick={handleClick}
        {...props}
      />
    );
  }

  // Text generic rendering
  return (
    <Component
      ref={elementRef}
      className={finalClassName}
      onClick={handleClick}
      {...props}
    >
      {textValue}
    </Component>
  );
};

export default Editable;
