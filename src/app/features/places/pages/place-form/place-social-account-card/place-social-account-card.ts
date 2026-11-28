import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AppIcon } from '../../../../../shared/ui/app-icon/app-icon';
import {
  SOCIAL_LINK_TYPES,
  SOCIAL_LINK_TYPE_LABEL,
} from '../../../../social-platforms/models/social-link-type';
import { SocialPlatform } from '../../../../social-platforms/models/social-platform';
import { toSocialPlatformLabel } from '../../../../social-platforms/models/social-platform-label';
import { SocialAccountFormGroup, createSocialLinkGroup } from '../../../state/social-account-form';

const LINK_TYPE_CHOICES = SOCIAL_LINK_TYPES.map((value) => ({
  value,
  label: SOCIAL_LINK_TYPE_LABEL[value],
}));

/** One account of the "وسائل التواصل" section: the platform, then its links with their type. */
@Component({
  selector: 'app-place-social-account-card',
  imports: [AppIcon, ReactiveFormsModule],
  templateUrl: './place-social-account-card.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceSocialAccountCard {
  readonly account = input.required<SocialAccountFormGroup>();
  /** `null` when the platform is no longer in the shared list; the card then shows its key. */
  readonly platform = input.required<SocialPlatform | null>();
  readonly removed = output<void>();

  protected readonly linkTypeChoices = LINK_TYPE_CHOICES;
  protected readonly isOpen = signal(true);
  protected readonly label = computed(() => {
    const platform = this.platform();
    return platform ? toSocialPlatformLabel(platform) : this.account().controls.platformKey.value;
  });
  private readonly urlInputs = viewChildren<ElementRef<HTMLInputElement>>('urlInput');

  protected toggle(): void {
    this.isOpen.update((isOpen) => !isOpen);
  }

  protected addLink(): void {
    this.account().controls.links.push(createSocialLinkGroup());
  }

  protected removeLink(index: number): void {
    this.account().controls.links.removeAt(index);
  }

  protected editLink(index: number): void {
    this.urlInputs()[index]?.nativeElement.focus();
  }
}
