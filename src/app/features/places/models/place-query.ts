import { PagedQuery } from '../../../core/models/paged-query';
import { PlaceStatus } from './place-status';
import { PlaceSort } from './place-sort';

export interface PlaceQuery extends PagedQuery {
  readonly status?: PlaceStatus;
  readonly category?: string;
  /** A plan slug; `free` for places with no paid plan. */
  readonly plan?: string;
  readonly sort?: PlaceSort;
}
