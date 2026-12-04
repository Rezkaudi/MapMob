import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, of, pipe, switchMap, tap } from 'rxjs';
import { withRequestStatus } from '../../../shared/state/with-request-status';
import { DeliveryPlatformRepository } from '../data/delivery-platform.repository';
import { DeliveryCompanyChoices } from '../models/delivery-company-choices';

const NO_CATEGORY_MESSAGE =
  'لا يوجد تصنيف لشركات التوصيل. أنشئ تصنيفاً باسم «شركات توصيل» من صفحة التصنيفات أولاً.';
const NO_COMPANY_MESSAGE =
  'لا توجد شركة توصيل متاحة. أضف مكاناً في تصنيف «شركات توصيل» من صفحة إضافة مكان أولاً.';

interface DeliveryCompaniesState {
  readonly choices: DeliveryCompanyChoices | null;
}

/** The "اختيار الشركة" list of the add dialog. */
export const DeliveryCompaniesStore = signalStore(
  withState<DeliveryCompaniesState>({ choices: null }),
  withRequestStatus(),
  withComputed(({ choices }) => ({
    options: computed(() =>
      (choices()?.companies ?? []).map((company) => ({ value: company.id, label: company.name })),
    ),
    emptyMessage: computed(() => {
      const loaded = choices();
      if (!loaded) {
        return null;
      }
      if (loaded.isCategoryMissing) {
        return NO_CATEGORY_MESSAGE;
      }
      return loaded.companies.length === 0 ? NO_COMPANY_MESSAGE : null;
    }),
  })),
  withMethods((store, repository = inject(DeliveryPlatformRepository)) => ({
    load: rxMethod<void>(
      pipe(
        tap(() => store.setLoading()),
        switchMap(() =>
          repository.getDeliveryCompanies().pipe(
            tap((choices) => {
              patchState(store, { choices });
              store.setLoaded();
            }),
            catchError((error: Error) => {
              store.setError(error.message);
              return of(null);
            }),
          ),
        ),
      ),
    ),
  })),
);
