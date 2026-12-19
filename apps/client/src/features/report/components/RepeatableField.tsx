'use client';

import { memo } from 'react';
import { Button, CloseIcon, TextField } from '@rastro/ui';

const REMOVE_ICON_SIZE = 18;

export interface RepeatableFieldProps {
  name: string;
  legend: string;
  hint: string;
  values: string[];
  max: number;
  mono?: boolean;
  type?: 'text' | 'url';
  placeholder?: string;
  errorFor: (index: number) => string | undefined;
  itemLabel: (position: number) => string;
  addLabel: string;
  removeLabel: (position: number) => string;
  onChange: (index: number, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

function RepeatableFieldComponent({
  name,
  legend,
  hint,
  values,
  max,
  mono,
  type = 'text',
  placeholder,
  errorFor,
  itemLabel,
  addLabel,
  removeLabel,
  onChange,
  onAdd,
  onRemove,
}: RepeatableFieldProps) {
  const hintId = `${name}-dica`;

  return (
    <fieldset className="relative m-0 min-w-0 border-0 p-0" aria-describedby={hintId}>
      <legend className="p-0 text-[15px] font-semibold sm:pr-48">{legend}</legend>
      <p id={hintId} className="m-0 mb-2 text-sm text-muted sm:pr-48">
        {hint}
      </p>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {values.map((value, index) => (
          <li key={index} className="flex animate-fade-in items-start gap-2">
            <TextField
              name={`${name}-${index}`}
              type={type}
              label={itemLabel(index + 1)}
              value={value}
              placeholder={placeholder}
              autoComplete="off"
              spellCheck={false}
              mono={mono}
              hideLabel
              error={errorFor(index)}
              onChange={(event) => onChange(index, event.target.value)}
              wrapperClassName="min-w-0 flex-1"
            />
            {values.length > 1 ? (
              <Button
                variant="ghost"
                onClick={() => onRemove(index)}
                className="px-3 text-sm"
                aria-label={removeLabel(index + 1)}
              >
                <CloseIcon size={REMOVE_ICON_SIZE} />
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
      {values.length < max ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={onAdd}
          className="mt-1 -ml-3 px-3 text-primary-strong sm:absolute sm:-top-2.5 sm:right-0 sm:mt-0 sm:ml-0"
        >
          {addLabel}
        </Button>
      ) : null}
    </fieldset>
  );
}

export const RepeatableField = memo(RepeatableFieldComponent);
