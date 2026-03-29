"use client";

import { useId, useMemo, useState } from "react";

import styles from "./search-combobox.module.scss";

type SearchComboboxProps = {
  label: string;
  placeholder: string;
  value: string;
  suggestions: string[];
  recentQueries?: string[];
  onChange: (value: string) => void;
  onSelect: (value: string) => void;
};

export function SearchCombobox({
  label,
  placeholder,
  value,
  suggestions,
  recentQueries = [],
  onChange,
  onSelect,
}: SearchComboboxProps) {
  const inputId = useId();
  const listId = `${inputId}-listbox`;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const options = useMemo(() => {
    if (suggestions.length > 0) {
      return suggestions;
    }
    if (!value.trim()) {
      return recentQueries;
    }
    return [];
  }, [recentQueries, suggestions, value]);

  return (
    <div className={styles.field}>
      <label className="srOnly" htmlFor={listId}>
        {label}
      </label>
      <input
        aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        aria-autocomplete="list"
        aria-controls={listId}
        aria-expanded={isOpen && options.length > 0}
        className={styles.input}
        id={inputId}
        onBlur={() => {
          window.setTimeout(() => setIsOpen(false), 120);
        }}
        onChange={(event) => {
          onChange(event.target.value);
          setActiveIndex(-1);
          setIsOpen(true);
        }}
        onFocus={() => {
          setActiveIndex(-1);
          setIsOpen(true);
        }}
        onKeyDown={(event) => {
          if (!options.length) {
            return;
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setIsOpen(true);
            setActiveIndex((current) => (current + 1) % options.length);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((current) => (current <= 0 ? options.length - 1 : current - 1));
          }
          if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            onSelect(options[activeIndex]);
            setIsOpen(false);
          }
          if (event.key === "Escape") {
            setIsOpen(false);
          }
        }}
        placeholder={placeholder}
        role="combobox"
        value={value}
      />
      {isOpen && options.length > 0 ? (
        <div className={styles.panel} id={listId} role="listbox">
          <div className={styles.hint}>{suggestions.length > 0 ? "Suggestions" : "Recent searches"}</div>
          {options.map((option, index) => (
            <button
              aria-selected={activeIndex === index}
              className={`${styles.option} ${activeIndex === index ? styles.optionActive : ""}`.trim()}
              id={`${listId}-${index}`}
              key={option}
              onMouseDown={() => onSelect(option)}
              role="option"
              type="button"
            >
              {option}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
