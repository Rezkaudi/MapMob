import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { AppIcon } from '../../../../../shared/ui/app-icon/app-icon';
import { InfoCard } from '../../../../../shared/ui/info-card/info-card';
import { PlaceContact } from '../../../models/place-contact';
import { PlaceSocialAccount } from '../../../models/place-social-account';
import { buildContactLinks } from './build-contact-links';

@Component({
  selector: 'app-place-contact-card',
  imports: [AppIcon, InfoCard],
  templateUrl: './place-contact-card.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceContactCard {
  readonly contact = input.required<PlaceContact>();
  readonly socialAccounts = input.required<readonly PlaceSocialAccount[]>();
  readonly edit = output<void>();

  protected readonly links = computed(() =>
    buildContactLinks(this.contact(), this.socialAccounts()),
  );
}
