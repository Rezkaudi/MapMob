import { SocialLinkType } from '../../social-platforms/models/social-link-type';

export interface PlaceSocialLink {
  readonly type: SocialLinkType;
  readonly url: string;
}
