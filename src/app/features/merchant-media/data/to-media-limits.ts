import { toPlanLimit } from '../../../shared/data/live-plan-limit';
import { MerchantMediaLibrary } from '../models/merchant-media-library';
import { LiveOwnerMediaSummary } from './live-owner-media-summary';

type MediaLimits = Pick<MerchantMediaLibrary, 'imageLimit' | 'videoLimit' | 'totalLimit'>;

// The server checks pictures and videos on their own caps, so those win over the total.
export function toMediaLimits({ quota }: LiveOwnerMediaSummary): MediaLimits {
  if (quota.imageQuota && quota.videoQuota) {
    return {
      imageLimit: toPlanLimit(quota.imageQuota.limit),
      videoLimit: toPlanLimit(quota.videoQuota.limit),
      totalLimit: null,
    };
  }
  return { imageLimit: null, videoLimit: null, totalLimit: toPlanLimit(quota.limit) };
}
