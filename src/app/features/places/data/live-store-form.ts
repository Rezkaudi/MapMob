import {
  setTranslatedField,
  setTranslatedFieldOrArabic,
} from '../../../shared/data/set-translated-field';
import { PlaceFormValue } from '../state/place-form-group';
import { readFilledSocialAccounts } from '../state/social-account-form';
import { appendLiveSocialLinks, toLegacySocialFields } from './live-social-links';
import { findOwnerLoginChanges } from './owner-login-changes';
import { PlaceIds } from './live-place-choices';
import { toLivePlaceStatus } from './live-place-mapping';

export type StoreSaveMode = 'create' | 'update';

// A new place sends its whole owner; an update sends the owner name and only the login fields that changed.
const NEW_OWNER_FIELDS = ['ownerName', 'ownerPhone', 'ownerEmail', 'ownerPassword'] as const;
const OPTIONAL_TEXT_FIELDS = ['extraPhone', 'website'] as const;
const PASSWORD_CONFIRMATION_FIELD = 'ownerPassword_confirmation';

function setIfFilled(form: FormData, name: string, value: string | null): void {
  if (value) {
    form.set(name, value);
  }
}

/** A new place needs both languages, so empty English repeats the Arabic; an edit leaves it out to keep the saved one. */
function setTranslated(
  form: FormData,
  name: string,
  arabic: string,
  english: string,
  mode: StoreSaveMode,
): void {
  if (mode === 'create') {
    setTranslatedFieldOrArabic(form, name, arabic, english);
    return;
  }
  setTranslatedField(form, name, arabic, english);
}

/**
 * Sends the link list, and fills the single contact fields from it for servers that read only those.
 * An update sends them even when empty, so a removed card clears its field.
 */
function appendSocialLinks(form: FormData, value: PlaceFormValue, mode: StoreSaveMode): void {
  const accounts = readFilledSocialAccounts(value.socialAccounts);
  appendLiveSocialLinks(form, accounts);
  const legacyFields = toLegacySocialFields(accounts);
  for (const [field, fieldValue] of Object.entries(legacyFields)) {
    if (mode === 'update') {
      form.set(field, fieldValue);
    } else {
      setIfFilled(form, field, fieldValue);
    }
  }
}

/** The store's own fields; hours, media, products and links are saved on their own routes. */
export function toLiveStoreForm(
  value: PlaceFormValue,
  ids: PlaceIds,
  mode: StoreSaveMode,
): FormData {
  const form = new FormData();
  if (mode === 'update') {
    form.set('_method', 'PUT');
  }
  setTranslated(form, 'name', value.name, value.englishName, mode);
  setTranslated(form, 'address', value.address, value.englishAddress, mode);
  if (value.description) {
    setTranslated(form, 'description', value.description, value.englishDescription, mode);
  }
  setIfFilled(form, 'mainCategoryId', ids.mainCategoryId);
  setIfFilled(form, 'subCategoryId', ids.subCategoryId);
  setIfFilled(form, 'governorateId', ids.governorateId);
  setIfFilled(form, 'areaId', ids.areaId);
  form.set('latitude', String(value.latitude));
  form.set('longitude', String(value.longitude));
  form.set('phone', value.phone);
  for (const field of OPTIONAL_TEXT_FIELDS) {
    setIfFilled(form, field, value[field]);
  }
  appendSocialLinks(form, value, mode);
  form.set('status', toLivePlaceStatus(value.status));
  if (mode === 'create') {
    for (const field of NEW_OWNER_FIELDS) {
      setIfFilled(form, field, value[field]);
    }
    return form;
  }
  setIfFilled(form, 'ownerName', value.ownerName.trim());
  for (const field of findOwnerLoginChanges(value)) {
    form.set(field, value[field]);
  }
  if (form.has('ownerPassword')) {
    form.set(PASSWORD_CONFIRMATION_FIELD, value.ownerPassword);
  }
  return form;
}
