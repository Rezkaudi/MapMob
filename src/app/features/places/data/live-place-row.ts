import { LiveReference } from '../../../core/http/live-reference';

export interface LivePlaceRowPlan extends LiveReference {
  readonly slug: string;
}

export interface LivePlaceRow {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  readonly publicUrl: string | null;
  readonly logoUrl: string | null;
  readonly category: LiveReference | null;
  readonly governorate: LiveReference | null;
  readonly rating: number;
  readonly status: string;
  /** Sent only for a free place ("free"); a paid place sends `plan` instead. */
  readonly planTier?: string | null;
  readonly plan?: LivePlaceRowPlan | null;
  readonly createdAt: string;
}
