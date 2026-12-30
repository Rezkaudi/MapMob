import { CountWords, formatArabicCount } from '../../../../../shared/formatting/arabic-count';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { SectionPanel } from '../../../../../shared/ui/section-panel/section-panel';
import { PlaceOffer } from '../../../models/place-offer';
import { OfferCard } from '../offer-card/offer-card';

const OFFER_WORDS: CountWords = {
  one: 'عرض واحد',
  two: 'عرضان',
  few: 'عروض',
  many: 'عرضاً',
};

@Component({
  selector: 'app-place-offers-card',
  imports: [SectionPanel, OfferCard],
  templateUrl: './place-offers-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceOffersCard {
  readonly offers = input.required<readonly PlaceOffer[]>();
  readonly placeName = input.required<string>();
  readonly addOffer = output<void>();

  protected readonly countLabel = computed(() =>
    formatArabicCount(this.offers().length, OFFER_WORDS),
  );
  protected readonly subtitle = computed(
    () => `العروض الترويجية الحالية الخاصة ب${this.placeName()}`,
  );
}
