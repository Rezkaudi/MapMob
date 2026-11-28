import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { FormArray } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { startWith, switchMap } from 'rxjs';
import { FormSection } from '../../../../../shared/ui/form-section/form-section';
import { DEFAULT_SOCIAL_LINK_TYPE } from '../../../../social-platforms/models/social-link-type';
import { SocialPlatform } from '../../../../social-platforms/models/social-platform';
import { SocialPlatformAddition } from '../../../../social-platforms/models/social-platform-addition';
import { SocialPlatformsStore } from '../../../../social-platforms/state/social-platforms.store';
import { SocialPlatformAdder } from '../../../../social-platforms/ui/social-platform-adder/social-platform-adder';
import {
  SocialAccountFormGroup,
  createSocialAccountGroup,
} from '../../../state/social-account-form';
import { PlaceSocialAccountCard } from '../place-social-account-card/place-social-account-card';

/** "وسائل التواصل": the place's accounts, and the button that adds one from the shared list. */
@Component({
  selector: 'app-place-social-section',
  imports: [FormSection, PlaceSocialAccountCard, SocialPlatformAdder],
  templateUrl: './place-social-section.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceSocialSection {
  readonly accounts = input.required<FormArray<SocialAccountFormGroup>>();

  private readonly platformsStore = inject(SocialPlatformsStore);

  /** The array's value only reaches a computed through its value stream. */
  private readonly accountsValue = toSignal(
    toObservable(this.accounts).pipe(
      switchMap((accounts) => accounts.valueChanges.pipe(startWith(accounts.getRawValue()))),
    ),
    { initialValue: [] },
  );
  protected readonly usedKeys = computed(() =>
    this.accountsValue().flatMap((account) => (account.platformKey ? [account.platformKey] : [])),
  );
  private readonly platformsByKey = computed(
    () => new Map(this.platformsStore.platforms().map((platform) => [platform.key, platform])),
  );

  protected platformOf(account: SocialAccountFormGroup): SocialPlatform | null {
    return this.platformsByKey().get(account.controls.platformKey.value) ?? null;
  }

  protected addAccount({ platformKey, firstUrl }: SocialPlatformAddition): void {
    this.accounts().push(
      createSocialAccountGroup({
        platformKey,
        links: [{ type: DEFAULT_SOCIAL_LINK_TYPE, url: firstUrl }],
      }),
    );
  }

  protected removeAccount(index: number): void {
    this.accounts().removeAt(index);
  }
}
