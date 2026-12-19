import { Handle, PromoCode, PublicUrl, ReportTargetsInput } from '@rastro/contracts';
import { TARGET_ERROR_KEYS } from '../constants';
import { TARGETS_ERRORS } from '../labels';
import type { TargetsFieldErrors, TargetsFormValues, TargetsValidation } from '../types';

function filled(values: string[]): { value: string; index: number }[] {
  return values
    .map((value, index) => ({ value: value.trim(), index }))
    .filter((entry) => entry.value !== '');
}

function profileErrors(values: TargetsFormValues): TargetsFieldErrors {
  const handle = values.handle.trim();
  const profileUrl = values.profileUrl.trim();
  if (handle === '' && profileUrl === '' && values.platform === null) {
    return {};
  }
  const errors: TargetsFieldErrors = {};
  if (values.platform === null) {
    errors[TARGET_ERROR_KEYS.platform] = TARGETS_ERRORS.platform;
  }
  if (!Handle.safeParse(handle).success) {
    errors[TARGET_ERROR_KEYS.handle] = TARGETS_ERRORS.handle;
  }
  if (profileUrl !== '' && !PublicUrl.safeParse(profileUrl).success) {
    errors[TARGET_ERROR_KEYS.profileUrl] = TARGETS_ERRORS.url;
  }
  return errors;
}

function listErrors(values: TargetsFormValues): TargetsFieldErrors {
  const errors: TargetsFieldErrors = {};
  for (const { value, index } of filled(values.links)) {
    if (!PublicUrl.safeParse(value).success) {
      errors[TARGET_ERROR_KEYS.link(index)] = TARGETS_ERRORS.url;
    }
  }
  for (const { value, index } of filled(values.promoCodes)) {
    if (!PromoCode.safeParse(value).success) {
      errors[TARGET_ERROR_KEYS.promoCode(index)] = TARGETS_ERRORS.promoCode;
    }
  }
  return errors;
}

export function toTargetsCandidate(values: TargetsFormValues) {
  const handle = values.handle.trim();
  const profileUrl = values.profileUrl.trim();
  return {
    profile:
      values.platform && handle !== ''
        ? { platform: values.platform, handle, url: profileUrl === '' ? undefined : profileUrl }
        : undefined,
    links: filled(values.links).map((entry) => entry.value),
    promoCodes: filled(values.promoCodes).map((entry) => entry.value),
  };
}

export function validateTargets(values: TargetsFormValues): TargetsValidation {
  const errors = { ...profileErrors(values), ...listErrors(values) };
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  const parsed = ReportTargetsInput.safeParse(toTargetsCandidate(values));
  if (!parsed.success) {
    return { ok: false, errors: { [TARGET_ERROR_KEYS.general]: TARGETS_ERRORS.required } };
  }
  return { ok: true, data: parsed.data };
}
