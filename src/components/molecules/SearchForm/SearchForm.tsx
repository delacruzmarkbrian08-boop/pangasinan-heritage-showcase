'use client';

import { useId, type FormEvent, type Ref } from 'react';
import { Button, Icon } from '@/components/atoms';
import styles from './SearchForm.module.css';

export type SearchFormProps = {
  /** Visible label. Always required: it is also the field's accessible name. */
  label: string;
  /** Hide the label on screen (it stays available to screen readers). */
  hideLabel?: boolean;
  placeholder?: string;
  /** Helper text under the field, linked with aria-describedby. */
  hint?: string;
  /** Controlled value. Pair it with `onValueChange`. */
  value?: string;
  defaultValue?: string;
  /** Called on every keystroke, for instant filtering. */
  onValueChange?: (value: string) => void;
  /** Called when the form is submitted (Enter key or the button). */
  onSearch?: (value: string) => void;
  /** Where the form goes when there is no `onSearch` handler, as a normal GET request. */
  action?: string;
  /** Name of the query parameter. */
  name?: string;
  buttonLabel?: string;
  /** Gives the parent access to the input, e.g. to move focus back to it. */
  inputRef?: Ref<HTMLInputElement>;
};

/**
 * Search Form molecule: a labelled search field + Icon + Button atoms.
 * It is a Client Component because it reacts to typing.
 */
export function SearchForm({
  label,
  hideLabel = false,
  placeholder,
  hint,
  value,
  defaultValue,
  onValueChange,
  onSearch,
  action,
  name = 'q',
  buttonLabel = 'Search',
  inputRef,
}: SearchFormProps) {
  const inputId = useId();
  const labelId = useId();
  const hintId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Without a handler, let the browser submit the form normally.
    if (!onSearch) return;
    event.preventDefault();
    onSearch(String(new FormData(event.currentTarget).get(name) ?? ''));
  }

  return (
    // The label also names the search landmark, so screen reader users can tell searches apart.
    <form
      role="search"
      aria-labelledby={labelId}
      className={styles.form}
      action={action}
      method="get"
      onSubmit={handleSubmit}
    >
      <label id={labelId} htmlFor={inputId} className={hideLabel ? 'visually-hidden' : styles.label}>
        {label}
      </label>
      <div className={styles.row}>
        <div className={styles.field}>
          <Icon name="search" className={styles.fieldIcon} />
          <input
            ref={inputRef}
            id={inputId}
            className={styles.input}
            type="search"
            name={name}
            value={value}
            defaultValue={defaultValue}
            placeholder={placeholder}
            autoComplete="off"
            enterKeyHint="search"
            aria-describedby={hint ? hintId : undefined}
            onChange={(event) => onValueChange?.(event.target.value)}
          />
        </div>
        <Button type="submit" className={styles.submit}>
          {buttonLabel}
        </Button>
      </div>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </form>
  );
}
