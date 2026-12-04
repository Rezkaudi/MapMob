import { LiveOptionalText, arabicTextOf } from '../../../shared/data/arabic-text-of';
import { NotificationFormOptions } from '../models/notification-form-options';

interface LiveNamedChoice {
  readonly id: string;
  readonly name: string | LiveOptionalText;
}

/** `/admin/notifications/formoptions` names each place in both languages; older replies sent one. */
export interface LiveNotificationFormOptions {
  readonly governorates: readonly (LiveNamedChoice & {
    readonly areas?: readonly LiveNamedChoice[];
  })[];
}

function nameOf(choice: LiveNamedChoice): string {
  return typeof choice.name === 'string' ? choice.name : (arabicTextOf(choice.name) ?? '');
}

export function toNotificationFormOptions(
  options: LiveNotificationFormOptions,
): NotificationFormOptions {
  return {
    governorates: options.governorates.map((governorate) => ({
      id: governorate.id,
      name: nameOf(governorate),
      areas: (governorate.areas ?? []).map((area) => ({ id: area.id, name: nameOf(area) })),
    })),
  };
}
