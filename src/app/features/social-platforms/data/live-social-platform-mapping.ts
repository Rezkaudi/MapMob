import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';
import { LiveSocialPlatform } from './live-social-platform';

export function toSocialPlatform(live: LiveSocialPlatform): SocialPlatform {
  return {
    key: live.key,
    name: live.name,
    englishName: live.englishName ?? '',
    iconUrl: live.iconUrl,
  };
}

/** The account link is not sent: it belongs to the place or page that asked for the platform. */
export function toLiveSocialPlatformForm(draft: SocialPlatformDraft): FormData {
  const form = new FormData();
  form.set('name[ar]', draft.name.trim());
  const englishName = draft.englishName.trim();
  if (englishName) {
    form.set('name[en]', englishName);
  }
  form.set('icon', draft.iconFile);
  return form;
}
