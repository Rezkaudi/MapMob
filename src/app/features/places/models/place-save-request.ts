import { MediaFile } from '../../../shared/ui/media-picker/media-file';
import { PlaceFormValue } from '../state/place-form-group';
import { EditedPlaceProduct } from './edited-place-product';
import { PlacePackage } from './place-package';
import { PlaceSavedParts } from './place-saved-parts';
import { WorkingDay } from './working-day';

/** Everything the place form saves: its fields and the lists it edits beside them. */
export interface PlaceSaveRequest {
  readonly value: PlaceFormValue;
  readonly week: readonly WorkingDay[];
  readonly images: readonly MediaFile[];
  readonly videos: readonly MediaFile[];
  readonly products: readonly EditedPlaceProduct[];
  /** The package the place had when the form opened; `null` for a new place. */
  readonly previousPackage: PlacePackage | null;
  /** What the edit form opened with; `null` for a new place, so every part is sent. */
  readonly saved: PlaceSavedParts | null;
}
