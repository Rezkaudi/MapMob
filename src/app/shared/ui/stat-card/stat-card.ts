import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AppIcon } from '../app-icon/app-icon';
import { Skeleton } from '../skeleton/skeleton';

/** The subscriptions summary tints its chips three ways, all without an icon. */
export type StatBadgeTone = 'success' | 'warning' | 'error';

/** A rise is green with the arrow up; a fall is red with the arrow down. */
export type StatDeltaTone = 'rise' | 'fall';

/** The complaints summary marks each status card with a coloured dot instead of the icon tile. */
export type StatDotTone = 'primary' | 'warning' | 'error' | 'success';

const BADGE_TONE_CLASSES: Record<StatBadgeTone, string> = {
  success: 'bg-status-success/16 text-status-success',
  warning: 'bg-accent/16 text-accent',
  error: 'bg-closed/16 text-closed',
};

const DELTA_TONE_CLASSES: Record<StatDeltaTone, { readonly chip: string; readonly arrow: string }> =
  {
    rise: { chip: BADGE_TONE_CLASSES.success, arrow: '' },
    fall: { chip: BADGE_TONE_CLASSES.error, arrow: 'rotate-180' },
  };

const DOT_TONE_CLASSES: Record<StatDotTone, string> = {
  primary: 'bg-primary',
  warning: 'bg-accent',
  error: 'bg-closed',
  success: 'bg-status-success',
};

@Component({
  selector: 'app-stat-card',
  imports: [AppIcon, Skeleton],
  templateUrl: './stat-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatCard {
  /** Matches a file in `public/assets/icons`. Not needed when the card shows a dot. */
  readonly icon = input<string>('');
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  /** Optional "+320 جديد" style chip shown next to the value. */
  readonly delta = input<string | null>(null);
  readonly deltaTone = input<StatDeltaTone>('rise');
  /** Optional red "تتطلب إجراء" style chip with a flag, for counts that need the admin. */
  readonly alert = input<string | null>(null);
  /** An iconless chip beside the value, as the subscriptions summary draws it. */
  readonly badge = input<string | null>(null);
  readonly badgeTone = input<StatBadgeTone>('success');
  /** Replaces the icon tile with a dot, as the complaints status cards draw it. */
  readonly dotTone = input<StatDotTone | null>(null);
  /** Small grey words on the value line, as the games cards draw "منذ انطلاق التطبيق". */
  readonly note = input<string | null>(null);
  /** A small third line, as the merchant cards draw "آخر 30 يوماً"; the card grows to fit it. */
  readonly caption = input<string | null>(null);
  /** `rtl` for a worded value such as "73 مستخدم", so the number stays on the right. */
  readonly valueDirection = input<'ltr' | 'rtl'>('ltr');
  readonly isLoading = input<boolean>(false);

  protected readonly heightClass = computed(() => (this.caption() ? 'h-[100px]' : 'h-[82px]'));
  protected readonly deltaClasses = computed(() => DELTA_TONE_CLASSES[this.deltaTone()]);
  protected readonly badgeClasses = computed(() => BADGE_TONE_CLASSES[this.badgeTone()]);
  protected readonly dotClasses = computed(() => {
    const tone = this.dotTone();
    return tone ? DOT_TONE_CLASSES[tone] : null;
  });
}
