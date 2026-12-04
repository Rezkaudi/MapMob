import { LiveReference } from '../../../core/http/live-reference';
import { LiveChoiceName } from './live-choice-name';

interface LiveNamedChoice {
  readonly id: string;
  readonly name: LiveChoiceName;
}

export interface LivePlaceFormOptions {
  readonly mainCategories: readonly (LiveReference & {
    readonly subCategories?: readonly LiveReference[];
  })[];
  readonly governorates?: readonly (LiveNamedChoice & {
    readonly areas?: readonly LiveNamedChoice[];
  })[];
}
