/** Sends `name[ar]`, and `name[en]` only when typed, so a save never wipes English the server did not send back. */
export function setTranslatedField(
  form: FormData,
  name: string,
  arabic: string,
  english: string,
): void {
  form.set(`${name}[ar]`, arabic);
  const typedEnglish = english.trim();
  if (typedEnglish) {
    form.set(`${name}[en]`, typedEnglish);
  }
}

/** For fields the server needs in both languages: empty English sends the Arabic words. */
export function setTranslatedFieldOrArabic(
  form: FormData,
  name: string,
  arabic: string,
  english: string,
): void {
  form.set(`${name}[ar]`, arabic);
  form.set(`${name}[en]`, english.trim() || arabic);
}
