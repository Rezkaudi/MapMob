import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormArray } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { startWith, switchMap } from 'rxjs';
import { AppIcon } from '../../../../../shared/ui/app-icon/app-icon';
import { FormSection } from '../../../../../shared/ui/form-section/form-section';
import { Toast } from '../../../../../shared/ui/toast/toast';
import { DEFAULT_SOCIAL_LINK_TYPE } from '../../../../social-platforms/models/social-link-type';
import { SocialPlatform } from '../../../../social-platforms/models/social-platform';
import { SocialPlatformDraft } from '../../../../social-platforms/models/social-platform-draft';
import { toSocialPlatformLabel } from '../../../../social-platforms/models/social-platform-label';
import { SocialPlatformsStore } from '../../../../social-platforms/state/social-platforms.store';
import { SocialPlatformDialog } from '../../../../social-platforms/ui/social-platform-dialog/social-platform-dialog';
import { PlaceSocialLink } from '../../../models/place-social-link';
import {
  SocialAccountFormGroup,
  createSocialAccountGroup,
} from '../../../state/social-account-form';
import { PlaceSocialAccountCard } from '../place-social-account-card/place-social-account-card';

const EMPTY_FIRST_LINK: PlaceSocialLink = { type: DEFAULT_SOCIAL_LINK_TYPE, url: '' };

/** "وسائل التواصل": the place's accounts, and the button that adds one from the shared list. */
@Component({
  selector: 'app-place-social-section',
  imports: [AppIcon, FormSection, PlaceSocialAccountCard, SocialPlatformDialog, Toast],
  templateUrl: './place-social-section.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceSocialSection {
  readonly accounts = input.required<FormArray<SocialAccountFormGroup>>();

  protected readonly platformsStore = inject(SocialPlatformsStore);
  protected readonly isPickerOpen = signal(false);
  protected readonly isDialogOpen = signal(false);

  /** The array's value only reaches a computed through its value stream. */
  private readonly accountsValue = toSignal(
    toObservable(this.accounts).pipe(
      switchMap((accounts) => accounts.valueChanges.pipe(startWith(accounts.getRawValue()))),
    ),
    { initialValue: [] },
  );
  private readonly platformsByKey = computed(
    () => new Map(this.platformsStore.platforms().map((platform) => [platform.key, platform])),
  );
  protected readonly availablePlatforms = computed(() => {
    const usedKeys = new Set(this.accountsValue().map((account) => account.platformKey));
    return this.platformsStore
      .platforms()
      .filter((platform) => !usedKeys.has(platform.key))
      .map((platform) => ({ platform, label: toSocialPlatformLabel(platform) }));
  });

  constructor() {
    this.platformsStore.load();
  }

  protected platformOf(account: SocialAccountFormGroup): SocialPlatform | null {
    return this.platformsByKey().get(account.controls.platformKey.value) ?? null;
  }

  protected togglePicker(): void {
    this.isPickerOpen.update((isOpen) => !isOpen);
  }

  protected pick(platform: SocialPlatform): void {
    this.addAccount(platform.key, EMPTY_FIRST_LINK);
    this.isPickerOpen.set(false);
  }

  protected openDialog(): void {
    this.isPickerOpen.set(false);
    this.isDialogOpen.set(true);
  }

  protected closeDialog(): void {
    this.isDialogOpen.set(false);
  }

  protected async createPlatform(draft: SocialPlatformDraft): Promise<void> {
    const platform = await this.platformsStore.create(draft);
    if (!platform) {
      return;
    }
    this.addAccount(platform.key, { type: DEFAULT_SOCIAL_LINK_TYPE, url: draft.accountUrl });
    this.isDialogOpen.set(false);
  }

  protected removeAccount(index: number): void {
    this.accounts().removeAt(index);
  }

  private addAccount(platformKey: string, firstLink: PlaceSocialLink): void {
    this.accounts().push(createSocialAccountGroup({ platformKey, links: [firstLink] }));
  }
}
