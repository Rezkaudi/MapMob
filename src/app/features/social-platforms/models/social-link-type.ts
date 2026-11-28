/** What a social link points at; the server takes these three words. */
export type SocialLinkType = 'page' | 'post' | 'story';

export const SOCIAL_LINK_TYPES: readonly SocialLinkType[] = ['page', 'post', 'story'];

export const SOCIAL_LINK_TYPE_LABEL: Record<SocialLinkType, string> = {
  page: 'صفحة (page)',
  post: 'منشور (post)',
  story: 'قصة (story)',
};

/** A new link starts as the account's page. */
export const DEFAULT_SOCIAL_LINK_TYPE: SocialLinkType = 'page';
