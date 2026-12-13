import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { CLOCK } from '../../../../core/config/clock';
import { ExportFileSaver } from '../../../../shared/files/export-file-saver';
import { toCalendarDay } from '../../../../shared/formatting/calendar-day';
import { ConfirmActionCopy } from '../../../../shared/ui/confirm-action-dialog/confirm-action-copy';
import { ConfirmActionDialog } from '../../../../shared/ui/confirm-action-dialog/confirm-action-dialog';
import { EmptyPageMessage } from '../../../../shared/ui/empty-page-message/empty-page-message';
import { ErrorState } from '../../../../shared/ui/error-state/error-state';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';
import { StatCard } from '../../../../shared/ui/stat-card/stat-card';
import { TablePagination } from '../../../../shared/ui/table-pagination/table-pagination';
import { Toast } from '../../../../shared/ui/toast/toast';
import { FormMode } from '../../../../shared/models/form-mode';
import { Subscription } from '../../models/subscription';
import { NEW_PLAN_TEMPLATE } from '../../models/new-plan-template';
import { PackagePlan } from '../../models/package-plan';
import { PlanDraft } from '../../models/plan-draft';
import { PlanRequest } from '../../models/plan-request';
import { PLAN_REQUEST_STATUS_CHOICES } from '../../models/plan-request-status-choices';
import { PlanRequestStatus } from '../../models/plan-request-status';
import { SubscriptionTab } from '../../models/subscription-tab';
import { PackagesStore } from '../../state/packages.store';
import { PlanRequestsStore } from '../../state/plan-requests.store';
import { toPlanFilterChoices } from '../../state/plan-filter-choices';
import { SubscriptionsStore } from '../../state/subscriptions.store';
import {
  buildPlanDeleteCopy,
  buildPlanStatusCopy,
  buildSubscriptionCancelCopy,
} from '../../ui/plan-dialog-copy';
import { BillingCycle } from '../../../../shared/models/billing-cycle';
import { BillingCycleToggle } from '../../../../shared/ui/billing-cycle-toggle/billing-cycle-toggle';
import { PlanCard } from '../../ui/plan-card/plan-card';
import { PlanFormDialog } from '../../ui/plan-form-dialog/plan-form-dialog';
import { buildRequestApproveCopy, buildRequestRejectCopy } from '../../ui/plan-request-dialog-copy';
import { PlanRequestTable } from '../../ui/plan-request-table/plan-request-table';
import { ChoiceChips } from '../../../../shared/ui/choice-chips/choice-chips';
import { SubscriptionTable } from '../../ui/subscription-table/subscription-table';
import { SubscriptionTabs } from '../../ui/subscription-tabs/subscription-tabs';
import { SubscriptionToolbar } from '../../ui/subscription-toolbar/subscription-toolbar';

/** A package waiting on the admin to confirm what should happen to it. */
interface PendingPlanAction {
  readonly plan: PackagePlan;
  readonly kind: 'status' | 'delete';
}

/** A merchant's plan request waiting on the admin to confirm the decision. */
interface PendingRequestDecision {
  readonly request: PlanRequest;
  readonly isApproval: boolean;
}

@Component({
  selector: 'app-subscription-hub',
  imports: [
    ConfirmActionDialog,
    EmptyPageMessage,
    ErrorState,
    PageHeader,
    BillingCycleToggle,
    ChoiceChips,
    PlanCard,
    PlanFormDialog,
    PlanRequestTable,
    StatCard,
    SubscriptionTable,
    SubscriptionTabs,
    SubscriptionToolbar,
    TablePagination,
    Toast,
  ],
  templateUrl: './subscription-hub.html',
  host: { class: 'flex min-h-full flex-col' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubscriptionHub implements OnInit {
  /** Set by the route the bell links to, so the page opens on that tab. */
  readonly initialTab = input<SubscriptionTab>('packages');

  private readonly fileSaver = inject(ExportFileSaver);
  private readonly clock = inject(CLOCK);

  protected readonly store = inject(PackagesStore);
  protected readonly planFilterChoices = computed(() => toPlanFilterChoices(this.store.plans()));
  protected readonly records = inject(SubscriptionsStore);
  protected readonly requests = inject(PlanRequestsStore);
  protected readonly requestStatusChoices = PLAN_REQUEST_STATUS_CHOICES;
  protected readonly requestDecision = signal<PendingRequestDecision | null>(null);
  protected readonly isRejectingRequest = computed(
    () => this.requestDecision()?.isApproval === false,
  );
  /** The reason the merchant reads in the rejection notice. */
  protected readonly rejectReason = signal('');
  protected readonly selectedTab = signal<SubscriptionTab>('packages');
  protected readonly cycle = signal<BillingCycle>('monthly');
  protected readonly pendingAction = signal<PendingPlanAction | null>(null);
  /** The package the edit dialog is open on, if any. */
  protected readonly editedPlan = signal<PackagePlan | null>(null);

  protected readonly isConfirmBusy = computed(
    () => this.store.isSaving() || this.records.isSaving() || this.requests.isSaving(),
  );
  /** The subscription waiting on the admin to confirm its cancel. */
  protected readonly subscriptionToCancel = signal<Subscription | null>(null);

  protected readonly confirmCopy = computed<ConfirmActionCopy | null>(() => {
    const decision = this.requestDecision();
    if (decision) {
      return decision.isApproval
        ? buildRequestApproveCopy(decision.request)
        : buildRequestRejectCopy(decision.request);
    }
    const toCancel = this.subscriptionToCancel();
    if (toCancel) {
      return buildSubscriptionCancelCopy(toCancel);
    }
    const pending = this.pendingAction();
    if (!pending) {
      return null;
    }
    return pending.kind === 'delete'
      ? buildPlanDeleteCopy(pending.plan)
      : buildPlanStatusCopy(pending.plan);
  });

  constructor() {
    this.store.load();
    this.records.loadSubscriptions();
    this.requests.loadPendingCount();
  }

  ngOnInit(): void {
    if (this.initialTab() !== 'packages') {
      this.selectTab(this.initialTab());
    }
  }

  protected selectTab(tab: SubscriptionTab): void {
    this.selectedTab.set(tab);
    if (tab === 'requests') {
      this.requests.loadRequests();
    }
  }

  protected pickRequestStatus(status: string | null): void {
    this.requests.setStatus(status as PlanRequestStatus | null);
  }

  protected askToDecideRequest(request: PlanRequest, isApproval: boolean): void {
    this.rejectReason.set('');
    this.requestDecision.set({ request, isApproval });
  }

  protected readonly isCreatingPlan = computed(() => this.editedPlan() === NEW_PLAN_TEMPLATE);
  protected readonly planDialogMode = computed<FormMode>(() =>
    this.isCreatingPlan() ? 'create' : 'edit',
  );

  protected addPlan(): void {
    this.editedPlan.set(NEW_PLAN_TEMPLATE);
  }

  protected editPlan(plan: PackagePlan): void {
    this.editedPlan.set(plan);
  }

  protected cancelEdit(): void {
    this.editedPlan.set(null);
    this.store.clearSaveError();
  }

  protected async savePlan(draft: PlanDraft): Promise<void> {
    const plan = this.editedPlan();
    if (!plan) {
      return;
    }
    const isSaved = this.isCreatingPlan()
      ? await this.store.createPlan(draft)
      : await this.store.savePlan(plan.id, draft);
    if (isSaved) {
      this.editedPlan.set(null);
    }
  }

  protected askToChangeStatus(plan: PackagePlan): void {
    this.pendingAction.set({ plan, kind: 'status' });
  }

  protected askToDelete(plan: PackagePlan): void {
    this.pendingAction.set({ plan, kind: 'delete' });
  }

  protected askToCancelSubscription(entry: Subscription): void {
    this.subscriptionToCancel.set(entry);
  }

  protected cancelPendingAction(): void {
    this.pendingAction.set(null);
    this.subscriptionToCancel.set(null);
    this.requestDecision.set(null);
    this.store.clearSaveError();
    this.records.clearSaveError();
    this.requests.clearSaveError();
  }

  protected async confirmPendingAction(): Promise<void> {
    const decision = this.requestDecision();
    if (decision) {
      await this.decideRequest(decision);
      return;
    }
    const toCancel = this.subscriptionToCancel();
    if (toCancel) {
      if (await this.records.cancelSubscription(toCancel.id)) {
        this.subscriptionToCancel.set(null);
        this.store.load();
      }
      return;
    }
    const pending = this.pendingAction();
    if (!pending) {
      return;
    }
    const done =
      pending.kind === 'delete'
        ? await this.store.deletePlan(pending.plan.id)
        : await this.store.setPlanActive(pending.plan.id, !pending.plan.isActive);
    if (done) {
      this.pendingAction.set(null);
    }
  }

  // An approval starts a new subscription, so the counts and the subscribers change too.
  private async decideRequest({ request, isApproval }: PendingRequestDecision): Promise<void> {
    const isDone = isApproval
      ? await this.requests.approveRequest(request.id)
      : await this.requests.rejectRequest(request.id, this.rejectReason().trim());
    if (!isDone) {
      return;
    }
    this.requestDecision.set(null);
    if (isApproval) {
      this.store.load();
      this.records.loadSubscriptions();
    }
  }

  protected async exportSubscriptions(): Promise<void> {
    const file = await this.records.exportSubscriptions();
    if (file) {
      await this.fileSaver.save(file, `subscriptions-${toCalendarDay(this.clock())}`);
    }
  }
}
