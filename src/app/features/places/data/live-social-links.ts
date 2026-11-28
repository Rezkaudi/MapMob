import { PlaceSocialAccount } from '../models/place-social-account';

/** The single contact fields the server still keeps beside the link list. */
export interface LegacySocialFields {
  readonly whatsapp: string;
  readonly facebook: string;
  readonly instagram: string;
  readonly telegram: string;
}

const WHATSAPP_LINK = /^https?:\/\/(?:www\.)?wa\.me\/(\d+)/i;

export function appendLiveSocialLinks(
  form: FormData,
  accounts: readonly PlaceSocialAccount[],
): void {
  const links = accounts.flatMap((account) =>
    account.links.map((link) => ({ platform: account.platformKey, ...link })),
  );
  links.forEach((link, index) => {
    const row = `socialLinks[${index}]`;
    form.set(`${row}[platform]`, link.platform);
    form.set(`${row}[type]`, link.type);
    form.set(`${row}[url]`, link.url);
    form.set(`${row}[sortOrder]`, String(index));
  });
}

function firstUrlOf(accounts: readonly PlaceSocialAccount[], platformKey: string): string {
  return accounts.find((account) => account.platformKey === platformKey)?.links[0]?.url ?? '';
}

/** A wa.me link becomes the number the WhatsApp field holds. */
function toWhatsappNumber(url: string): string {
  return WHATSAPP_LINK.exec(url)?.[1] ?? url;
}

export function toLegacySocialFields(accounts: readonly PlaceSocialAccount[]): LegacySocialFields {
  return {
    whatsapp: toWhatsappNumber(firstUrlOf(accounts, 'whatsapp')),
    facebook: firstUrlOf(accounts, 'facebook'),
    instagram: firstUrlOf(accounts, 'instagram'),
    telegram: firstUrlOf(accounts, 'telegram'),
  };
}
