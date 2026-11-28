import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LegalPageDraft } from '../models/legal-page-draft';
import { hasText } from '../../../shared/forms/has-text';

function requiredText() {
  return new FormControl('', { nonNullable: true, validators: [Validators.required, hasText] });
}

export function createLegalPageFormGroup() {
  return new FormGroup({
    title: requiredText(),
    englishTitle: requiredText(),
    body: requiredText(),
    englishBody: new FormControl('', { nonNullable: true }),
  });
}

export type LegalPageFormGroup = ReturnType<typeof createLegalPageFormGroup>;
export type LegalPageFormValue = ReturnType<LegalPageFormGroup['getRawValue']>;

export function toLegalPageDraft(value: LegalPageFormValue): LegalPageDraft {
  return {
    title: value.title.trim(),
    englishTitle: value.englishTitle.trim(),
    body: value.body,
    englishBody: value.englishBody,
  };
}
