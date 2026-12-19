'use client';

import { useCallback, useState, type FormEvent } from 'react';
import type { Platform, ReportTargetsInput } from '@rastro/contracts';
import { validateTargets } from '../lib/validate-targets';
import type { TargetsFieldErrors, TargetsFormValues } from '../types';

type ListField = 'links' | 'promoCodes';

function initialValues(targets: ReportTargetsInput | null): TargetsFormValues {
  return {
    platform: targets?.profile?.platform ?? null,
    handle: targets?.profile?.handle ?? '',
    profileUrl: targets?.profile?.url ?? '',
    links: targets && targets.links.length > 0 ? targets.links : [''],
    promoCodes: targets && targets.promoCodes.length > 0 ? targets.promoCodes : [''],
  };
}

export function useTargetsForm(
  initial: ReportTargetsInput | null,
  onValid: (targets: ReportTargetsInput) => void,
) {
  const [values, setValues] = useState<TargetsFormValues>(() => initialValues(initial));
  const [errors, setErrors] = useState<TargetsFieldErrors>({});

  const setPlatform = useCallback(
    (platform: Platform) => setValues((current) => ({ ...current, platform })),
    [],
  );

  const setText = useCallback(
    (field: 'handle' | 'profileUrl', value: string) =>
      setValues((current) => ({ ...current, [field]: value })),
    [],
  );

  const setListItem = useCallback(
    (field: ListField, index: number, value: string) =>
      setValues((current) => ({
        ...current,
        [field]: current[field].map((item, i) => (i === index ? value : item)),
      })),
    [],
  );

  const addListItem = useCallback(
    (field: ListField) =>
      setValues((current) => ({ ...current, [field]: [...current[field], ''] })),
    [],
  );

  const removeListItem = useCallback(
    (field: ListField, index: number) =>
      setValues((current) => ({
        ...current,
        [field]: current[field].filter((_, i) => i !== index),
      })),
    [],
  );

  const onSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const result = validateTargets(values);
      if (result.ok) {
        setErrors({});
        onValid(result.data);
        return;
      }
      setErrors(result.errors);
    },
    [values, onValid],
  );

  return {
    values,
    errors,
    setPlatform,
    setText,
    setListItem,
    addListItem,
    removeListItem,
    onSubmit,
  };
}
