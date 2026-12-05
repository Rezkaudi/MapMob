import { MediaFile } from '../../../shared/ui/media-picker/media-file';
import { PlaceFormValue } from '../state/place-form-group';
import { PlaceProduct } from './place-product';
import { WorkingDay } from './working-day';

/** The place as the edit form opened it, so a save sends only what differs. */
export interface PlaceSavedParts {
  readonly value: PlaceFormValue;
  /** `null` when the server keeps no hours, so the shown week is saved once. */
  readonly week: readonly WorkingDay[] | null;
  readonly images: readonly MediaFile[];
  readonly videos: readonly MediaFile[];
  readonly products: readonly PlaceProduct[];
}
