import { LiveOptionalText } from '../../../shared/data/arabic-text-of';

/** The parts of a main category the company picker reads. */
export interface LiveDeliveryCategory {
  readonly id: number | string;
  readonly name: string;
  readonly translations?: { readonly name?: LiveOptionalText };
}
