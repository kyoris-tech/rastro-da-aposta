'use client';

import { memo } from 'react';
import type { ReportTargetsInput } from '@rastro/contracts';
import { TextField } from '@rastro/ui';
import { MAX_LINKS, MAX_PROMO_CODES, TARGET_ERROR_KEYS } from '../constants';
import { useTargetsForm } from '../hooks/use-targets-form';
import type { TargetsFormValues } from '../types';
import { TARGETS_LABELS } from '../labels';
import { FieldError } from './FieldError';
import { PlatformPicker } from './PlatformPicker';
import { RepeatableField } from './RepeatableField';
import { StepActions } from './StepActions';
import { StepHeading } from './StepHeading';

const GENERAL_ERROR_ID = 'alvos-erro';

export interface TargetsStepProps {
  initial: ReportTargetsInput | null;
  draft?: TargetsFormValues | null;
  onChange?: (values: TargetsFormValues) => void;
  onBack: () => void;
  onValid: (targets: ReportTargetsInput) => void;
}

function TargetsStepComponent({ initial, draft, onChange, onBack, onValid }: TargetsStepProps) {
  const form = useTargetsForm(initial, onValid, { draft, onChange });
  const { values, errors } = form;

  return (
    <form
      onSubmit={form.onSubmit}
      noValidate
      aria-describedby={errors.general ? GENERAL_ERROR_ID : undefined}
      data-report-step
    >
      <StepHeading id="etapa-alvos" title={TARGETS_LABELS.title} lead={TARGETS_LABELS.lead} />

      <div className="flex flex-col gap-5">
        <fieldset className="m-0 flex min-w-0 flex-col gap-3.5 border-0 p-0">
          <legend className="mb-2.5 p-0 text-[15px] font-semibold">
            {TARGETS_LABELS.profileLegend}
          </legend>
          <PlatformPicker
            value={values.platform}
            error={errors[TARGET_ERROR_KEYS.platform]}
            onChange={form.setPlatform}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              name="perfil"
              label={TARGETS_LABELS.handle}
              placeholder={TARGETS_LABELS.handlePlaceholder}
              value={values.handle}
              autoComplete="off"
              spellCheck={false}
              error={errors[TARGET_ERROR_KEYS.handle]}
              onChange={(event) => form.setText('handle', event.target.value)}
            />
            <TextField
              name="perfil-link"
              type="url"
              label={TARGETS_LABELS.profileUrl}
              placeholder={TARGETS_LABELS.urlPlaceholder}
              value={values.profileUrl}
              autoComplete="off"
              spellCheck={false}
              mono
              error={errors[TARGET_ERROR_KEYS.profileUrl]}
              onChange={(event) => form.setText('profileUrl', event.target.value)}
            />
          </div>
        </fieldset>

        <div className="grid gap-5 md:grid-cols-2">
          <RepeatableField
            name="links"
            type="url"
            legend={TARGETS_LABELS.linksLegend}
            hint={TARGETS_LABELS.linksHint}
            values={values.links}
            max={MAX_LINKS}
            mono
            placeholder={TARGETS_LABELS.urlPlaceholder}
            errorFor={(index) => errors[TARGET_ERROR_KEYS.link(index)]}
            itemLabel={TARGETS_LABELS.linkLabel}
            addLabel={TARGETS_LABELS.addLink}
            removeLabel={TARGETS_LABELS.removeLink}
            onChange={(index, value) => form.setListItem('links', index, value)}
            onAdd={() => form.addListItem('links')}
            onRemove={(index) => form.removeListItem('links', index)}
          />

          <RepeatableField
            name="codigos"
            legend={TARGETS_LABELS.promoLegend}
            hint={TARGETS_LABELS.promoHint}
            values={values.promoCodes}
            max={MAX_PROMO_CODES}
            mono
            errorFor={(index) => errors[TARGET_ERROR_KEYS.promoCode(index)]}
            itemLabel={TARGETS_LABELS.promoLabel}
            addLabel={TARGETS_LABELS.addPromo}
            removeLabel={TARGETS_LABELS.removePromo}
            onChange={(index, value) => form.setListItem('promoCodes', index, value)}
            onAdd={() => form.addListItem('promoCodes')}
            onRemove={(index) => form.removeListItem('promoCodes', index)}
          />
        </div>
      </div>

      <div role="alert" className="empty:hidden">
        {errors.general ? <FieldError id={GENERAL_ERROR_ID} message={errors.general} /> : null}
      </div>
      <StepActions onBack={onBack} />
    </form>
  );
}

export const TargetsStep = memo(TargetsStepComponent);
