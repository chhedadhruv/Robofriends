'use client';
import { forwardRef, useEffect, useId, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBox = forwardRef(function SearchBox({ value, onChange, onCommit, suggestions, recents }, inputRef) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const items = value.trim().length >= 2
    ? suggestions.map((s) => ({ text: s, kind: 'Suggestion' }))
    : !value ? recents.map((s) => ({ text: s, kind: 'Recent' })) : [];
  const expanded = open && items.length > 0;

  useEffect(() => setActive(-1), [value]);

  const pick = (text) => { onChange(text); onCommit(text); setOpen(false); };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault(); setOpen(true);
      setActive((a) => (a + 1) % Math.max(items.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
    } else if (e.key === 'Enter') {
      if (expanded && active >= 0) { e.preventDefault(); pick(items[active].text); }
      else { onCommit(value); setOpen(false); }
    } else if (e.key === 'Escape') {
      if (expanded) setOpen(false); else onChange('');
    }
  };

  return (
    <div className="search-wrapper" role="search">
      <label htmlFor={`${id}-input`} className="visually-hidden">Search robots by name or email</label>
      <div className="search-input-wrapper">
        <FaSearch className="search-icon" aria-hidden="true" />
        <input
          id={`${id}-input`}
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={expanded}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={expanded && active >= 0 ? `${id}-opt-${active}` : undefined}
          placeholder="Search robots by name or email  ( / )"
          className="search-input"
          autoComplete="off"
          value={value}
          onChange={(e) => { onChange(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKeyDown}
        />
        {value && (
          <button type="button" className="clear-search-btn" aria-label="Clear search" onClick={() => { onChange(''); inputRef?.current?.focus(); }}>
            <FaTimes aria-hidden="true" />
          </button>
        )}
      </div>
      {expanded && (
        <ul id={`${id}-list`} role="listbox" className="search-suggestions" aria-label="Search suggestions">
          {items.map((it, i) => (
            <li
              key={`${it.kind}-${it.text}`}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={i === active}
              className={`suggestion-item ${i === active ? 'active' : ''}`}
              onMouseDown={(e) => { e.preventDefault(); pick(it.text); }}
            >
              <FaSearch className="suggestion-icon" aria-hidden="true" />
              {it.text}
              <span className="suggestion-kind">{it.kind}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});

export default SearchBox;
