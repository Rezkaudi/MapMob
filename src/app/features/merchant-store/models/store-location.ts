import { NamedReference } from '../../../shared/models/named-reference';

/** The governorate and area are set by an admin; the owner edits the rest. */
export interface StoreLocation {
  readonly governorate: NamedReference;
  readonly area: NamedReference;
  readonly address: string;
  /** Empty when the server keeps no English address. */
  readonly englishAddress: string;
  readonly latitude: number;
  readonly longitude: number;
}
