import React from 'react';
import { glossary } from '../data/glossary';

export function GlossaryTooltip({ word, termKey }) {
  const glossaryItem = glossary[termKey.toLowerCase()];
  
  if (!glossaryItem) return <span>{word}</span>;

  return (
    <span className="tooltip-container">
      <span className="glossary-word" tabIndex="0">
        {word}
      </span>
      <span className="tooltip-content">
        <div className="tooltip-title">{glossaryItem.term}</div>
        {glossaryItem.definition}
      </span>
    </span>
  );
}

// Utility component to search a string and automatically wrap glossary terms in Tooltips
export function GlossaryText({ text }) {
  if (!text) return null;

  // Get all glossary keys, sorted by length descending so that longer phrases match first
  // (e.g. "gabi leaves" matches before "gabi" if we had both)
  const keys = Object.keys(glossary).sort((a, b) => b.length - a.length);
  
  if (keys.length === 0) return <span>{text}</span>;

  // Build a regex pattern: \b(term1|term2|...)\b
  // Escape regex special chars
  const escapedKeys = keys.map(k => k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  
  // We match word boundaries, but we also want to match terms when they might have suffixes (like plural s)
  // or exist as part of a larger ingredient string.
  // Using a simple case-insensitive regex matching the exact terms.
  const regex = new RegExp(`\\b(${escapedKeys.join('|')})\\b`, 'gi');

  const parts = text.split(regex);
  if (parts.length === 1) return <span>{text}</span>;

  return (
    <span>
      {parts.map((part, index) => {
        // If this part matches a glossary key, wrap it!
        const lowerPart = part.toLowerCase();
        if (glossary[lowerPart]) {
          return <GlossaryTooltip key={index} word={part} termKey={lowerPart} />;
        }
        return part;
      })}
    </span>
  );
}
