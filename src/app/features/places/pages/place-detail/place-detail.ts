import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ConfirmAction, statusAfter } from '../../../../shared/models/confirm-action';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { ConfirmActionDialog } from '../../../../shared/ui/confirm-action-dialog/confirm-action-dialog';
import { ErrorState } from '../../../../shared/ui/error-state/error-state';
import { FormPageHeading } from '../../../../shared/ui/form-page-heading/form-page-heading';
import { InfoCard } from '../../../../shared/ui/info-card/info-card';
import { StoreQrCard } from '../../../../shared/ui/store-qr-card/store-qr-card';
import { Toast } from '../../../../shared/ui/toast/toast';
import { PlaceEditSection } from '../../models/place-edit-section';
import { PlaceDetailStore } from '../../state/place-detail.store';
import { PlaceActivityCard } from './place-activity-card/place-activity-card';
import { PlaceDeliveryCard } from './place-delivery-card/place-delivery-card';
import { PlaceDetailSkeleton } from './place-detail-skeleton/place-detail-skeleton';
import { PlaceGallery } from './place-gallery/place-gallery';
import { PlaceContactCard } from './place-contact-card/place-contact-card';
import { PlaceHoursCard } from './place-hours-card/place-hours-card';
import { PlaceLocationCard } from './place-location-card/place-location-card';
import { PlaceOffersCard } from './place-offers-card/place-offers-card';
import { PlaceOwnerCard } from './place-owner-card/place-owner-card';
import { PlaceProductsCard } from './place-products-card/place-products-card';
import { buildPlaceConfirmCopy } from '../../ui/place-confirm-copy';
import { PlaceStatusBadge } from './place-status-badge/place-status-badge';
import { PlaceSubscriptionCard } from './place-subscription-card/place-subscription-card';
import { PlaceVideosCard } from './place-videos-card/place-videos-card';

@Component({
  selector: 'app-place-detail',
  imports: [
    AppIcon,
    ConfirmActionDialog,
    ErrorState,
    FormPageHeading,
    InfoCard,
    PlaceActivityCard,
    PlaceDeliveryCard,
    PlaceDetailSkeleton,
    PlaceGallery,
    PlaceContactCard,
    PlaceHoursCard,
    PlaceLocationCard,
    PlaceOffersCard,
    PlaceOwnerCard,
    PlaceProductsCard,
    PlaceStatusBadge,
    PlaceSubscriptionCard,
    PlaceVideosCard,
    StoreQrCard,
    Toast,
    RouterLink,
  ],
  templateUrl: './place-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceDetail {
  /** Bound from the route parameter by `withComponentInputBinding`. */
  readonly id = input.required<string>();

  private readonly router = inject(Router);

  protected readonly store = inject(PlaceDetailStore);

  protected readonly place = this.store.place;
  protected readonly isSuspended = computed(() => this.place()?.status === 'suspended');
  protected readonly pendingAction = signal<ConfirmAction | null>(null);
  protected readonly confirmCopy = computed(() => {
    const action = this.pendingAction();
    const place = this.place();
    return action && place ? buildPlaceConfirmCopy(action, place.name) : null;
  });

  constructor() {
    this.store.loadPlace(this.id);
  }

  protected reload(): void {
    this.store.loadPlace(this.id());
  }

  /** Every edit on this page opens the form, scrolled to the matching section. */
  protected goToEdit(section: PlaceEditSection): void {
    this.router.navigate(['/admin/places', this.id(), 'edit'], { fragment: section });
  }

  protected goToNewOffer(): void {
    this.router.navigate(['/admin/offers', 'new']);
  }

  protected askForStatusChange(): void {
    this.pendingAction.set(this.isSuspended() ? 'activate' : 'suspend');
  }

  protected askForDelete(): void {
    this.pendingAction.set('delete');
  }

  protected cancelAction(): void {
    this.pendingAction.set(null);
    this.store.clearSaveError();
  }

  protected async confirmAction(): Promise<void> {
    const action = this.pendingAction();
    const place = this.place();
    if (!action || !place) {
      return;
    }
    if (action === 'delete') {
      await this.deleteThenLeave(place.id);
      return;
    }
    if (await this.store.changeStatus(place.id, statusAfter(action))) {
      this.pendingAction.set(null);
    }
  }

  private async deleteThenLeave(id: string): Promise<void> {
    if (await this.store.deletePlace(id)) {
      this.pendingAction.set(null);
      await this.router.navigate(['/admin/places']);
    }
  }
}
