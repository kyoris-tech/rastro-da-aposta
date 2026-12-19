'use client';

import { memo, useState, type FormEvent } from 'react';
import type { CategoryResponse } from '@rastro/contracts';
import { AlertIcon, IconTile } from '@rastro/ui';
import { CategoryIcon } from '@/components/category/CategoryIcon';
import { categoryVisual } from '@/components/category/category-visuals';
import { staggerStyle } from '@/lib/motion';
import { NOT_GAMBLING_OPTION } from '../constants';
import { CATEGORY_STEP_LABELS } from '../labels';
import { FieldError } from './FieldError';
import { StepActions } from './StepActions';
import { ChoiceCard } from './ChoiceCard';
import { StepHeading } from './StepHeading';

const FIELD_NAME = 'categoria';
const HEADING_ID = 'etapa-categoria';
const ERROR_ID = 'categoria-erro';
const NOT_GAMBLING_ICON_SIZE = 18;

export interface CategoryStepProps {
  categories: CategoryResponse[];
  selected: string | null;
  autoFocus: boolean;
  onChoose: (slug: string) => void;
}

function CategoryStepComponent({ categories, selected, autoFocus, onChoose }: CategoryStepProps) {
  const [value, setValue] = useState<string | null>(selected);
  const [error, setError] = useState<string | undefined>();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value) {
      setError(CATEGORY_STEP_LABELS.required);
      return;
    }
    onChoose(value);
  }

  function onSelect(next: string) {
    setValue(next);
    setError(undefined);
  }

  return (
    <form onSubmit={onSubmit} noValidate data-report-step>
      <fieldset
        className="m-0 min-w-0 border-0 p-0"
        aria-labelledby={HEADING_ID}
        aria-describedby={error ? ERROR_ID : undefined}
      >
        <StepHeading
          id={HEADING_ID}
          title={CATEGORY_STEP_LABELS.legend}
          lead={CATEGORY_STEP_LABELS.hint}
          hideLeadOnMobile
          autoFocus={autoFocus}
        />
        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:gap-3 lg:grid-cols-3">
          {categories.map((category, index) => {
            const visual = categoryVisual(category.slug);
            return (
              <li
                key={category.slug}
                className="stagger animate-fade-up"
                style={staggerStyle(index)}
              >
                <ChoiceCard
                  name={FIELD_NAME}
                  value={category.slug}
                  checked={value === category.slug}
                  title={category.name}
                  description={category.description}
                  icon={<CategoryIcon icon={visual.icon} tone={visual.tone} />}
                  onSelect={onSelect}
                />
              </li>
            );
          })}
          <li
            className="stagger col-span-full animate-fade-up"
            style={staggerStyle(categories.length)}
          >
            <ChoiceCard
              layout="row"
              name={FIELD_NAME}
              value={NOT_GAMBLING_OPTION}
              checked={value === NOT_GAMBLING_OPTION}
              title={CATEGORY_STEP_LABELS.notGambling}
              description={CATEGORY_STEP_LABELS.notGamblingDescription}
              icon={
                <IconTile tone="neutral" size="sm">
                  <AlertIcon size={NOT_GAMBLING_ICON_SIZE} />
                </IconTile>
              }
              onSelect={onSelect}
            />
          </li>
        </ul>
        <FieldError id={ERROR_ID} message={error} />
      </fieldset>
      <StepActions />
    </form>
  );
}

export const CategoryStep = memo(CategoryStepComponent);
