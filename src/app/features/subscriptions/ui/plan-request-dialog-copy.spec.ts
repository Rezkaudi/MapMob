import { buildPlanRequest } from '../testing/plan-request-samples';
import { buildRequestApproveCopy, buildRequestRejectCopy } from './plan-request-dialog-copy';

describe('plan request dialog copy', () => {
  it('names the store and the plan, and says the store moves to it now', () => {
    const copy = buildRequestApproveCopy(buildPlanRequest('41'));

    expect(copy.question).toContain('صيدلية غنى');
    expect(copy.question).toContain('كاش');
    expect(copy.tone).toBe('success');
    expect(copy.confirmLabel).toBe('قبول الطلب');
  });

  it('says the store keeps its plan when the request is rejected', () => {
    const copy = buildRequestRejectCopy(buildPlanRequest('41'));

    expect(copy.question).toContain('صيدلية غنى');
    expect(copy.tone).toBe('danger');
    expect(copy.confirmLabel).toBe('رفض الطلب');
  });
});
