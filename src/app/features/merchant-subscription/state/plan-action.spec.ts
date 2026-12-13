import { PlanChangeRequest } from '../models/plan-change-request';
import {
  BASIC_PLAN,
  CURRENT_RECORD,
  FEATURED_PLAN,
  FREE_PLAN,
  buildOverview,
} from '../testing/merchant-subscription-fixture';
import { choosePlanAction, findUpgradeTarget } from './plan-action';

function pending(planId: string): PlanChangeRequest {
  return {
    id: 'request-1',
    kind: 'upgrade',
    plan: { id: planId, name: 'x' },
    term: 'monthly',
    status: 'pending',
    createdAt: '2026-09-10T08:00:00Z',
  };
}

describe('plan action', () => {
  const overview = buildOverview();

  it('marks the current plan as the active one, with nothing to press, even when renewal is due', () => {
    expect(choosePlanAction(BASIC_PLAN, overview)).toEqual({
      kind: 'current',
      label: 'باقتك الحالية النشطة',
      isDisabled: true,
    });
  });

  it('offers an upgrade on a dearer tier and a move on a cheaper one', () => {
    expect(choosePlanAction(FEATURED_PLAN, overview)).toEqual({
      kind: 'upgrade',
      label: 'ترقية الباقة الآن',
      isDisabled: false,
    });
    expect(choosePlanAction(FREE_PLAN, overview)).toEqual({
      kind: 'downgrade',
      label: 'اختيار الباقة المجانية',
      isDisabled: false,
    });
  });

  it('compares prices, not tiers, so a dearer plan of the same tier is still an upgrade', () => {
    const dearerBasic = { ...BASIC_PLAN, id: 'plan-basic-plus', name: 'كاش', monthlyPrice: 200000 };
    const withTwoBasics = buildOverview({
      plans: [FREE_PLAN, BASIC_PLAN, dearerBasic, FEATURED_PLAN],
    });

    expect(choosePlanAction(dearerBasic, withTwoBasics).kind).toBe('upgrade');
    expect(findUpgradeTarget(withTwoBasics)?.id).toBe('plan-basic-plus');
  });

  it('shows the requested plan as under review and locks the others', () => {
    const waiting = buildOverview({ pendingRequest: pending(FEATURED_PLAN.id) });

    expect(choosePlanAction(FEATURED_PLAN, waiting)).toEqual({
      kind: 'pending',
      label: 'طلبك قيد المراجعة',
      isDisabled: true,
    });
    expect(choosePlanAction(FREE_PLAN, waiting).isDisabled).toBe(true);
  });

  it('upgrades the hero to the next tier up, and to nothing from the top', () => {
    expect(findUpgradeTarget(overview)?.id).toBe(FEATURED_PLAN.id);

    const onTop = buildOverview({
      current: { ...CURRENT_RECORD, plan: { id: FEATURED_PLAN.id, name: FEATURED_PLAN.name } },
    });
    expect(findUpgradeTarget(onTop)).toBeNull();
  });
});
