import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AppIcon } from '../../../../../shared/ui/app-icon/app-icon';
import { PlacePlan, PlacePlanTone } from '../../../models/place-plan';

const PACKAGE_CLASSES: Record<PlacePlanTone, string> = {
  free: 'bg-text-muted',
  basic: 'bg-primary',
  premium: 'bg-accent',
};

@Component({
  selector: 'app-package-badge',
  imports: [AppIcon],
  templateUrl: './package-badge.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PackageBadge {
  readonly plan = input.required<PlacePlan>();

  protected readonly label = computed(() => this.plan().name);
  protected readonly packageClasses = computed(() => PACKAGE_CLASSES[this.plan().tone]);
}
