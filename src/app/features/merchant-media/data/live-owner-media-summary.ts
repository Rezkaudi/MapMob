import { LiveOwnerQuotaSummary } from '../../../shared/data/live-owner-quota-summary';

interface LiveKindQuota {
  readonly used: number;
  readonly limit: number;
}

/** The media summary adds a cap per kind beside the shared one. */
export interface LiveOwnerMediaSummary extends LiveOwnerQuotaSummary {
  readonly quota: LiveOwnerQuotaSummary['quota'] & {
    readonly imageQuota?: LiveKindQuota;
    readonly videoQuota?: LiveKindQuota;
  };
}
