import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { Toast } from '../../../../shared/ui/toast/toast';
import { SocialPlatform } from '../../models/social-platform';
import { SocialPlatformAddition } from '../../models/social-platform-addition';
import { SocialPlatformDraft } from '../../models/social-platform-draft';
import { toSocialPlatformLabel } from '../../models/social-platform-label';
import { SocialPlatformsStore } from '../../state/social-platforms.store';
import { SocialPlatformDialog } from '../social-platform-dialog/social-platform-dialog';

/** "إضافة وسيلة تواصل جديدة": picks a platform from the shared list, or adds a new one through the dialog. */
@Component({
  selector: 'app-social-platform-adder',
  imports: [AppIcon, SocialPlatformDialog, Toast],
  templateUrl: './social-platform-adder.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialPlatformAdder {
  /** The platforms the page already shows; the list leaves them out. */
  readonly usedKeys = input<readonly string[]>([]);
  readonly added = output<SocialPlatformAddition>();

  protected readonly platformsStore = inject(SocialPlatformsStore);
  protected readonly isPickerOpen = signal(false);
  protected readonly isDialogOpen = signal(false);
  protected readonly availablePlatforms = computed(() => {
    const usedKeys = new Set(this.usedKeys());
    return this.platformsStore
      .platforms()
      .filter((platform) => !usedKeys.has(platform.key))
      .map((platform) => ({ platform, label: toSocialPlatformLabel(platform) }));
  });

  constructor() {
    this.platformsStore.load();
  }

  protected togglePicker(): void {
    this.isPickerOpen.update((isOpen) => !isOpen);
  }

  protected pick(platform: SocialPlatform): void {
    this.added.emit({ platformKey: platform.key, firstUrl: '' });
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
    this.added.emit({ platformKey: platform.key, firstUrl: draft.accountUrl });
    this.isDialogOpen.set(false);
  }
}
