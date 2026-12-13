import { LIVE_PLAN_REQUEST } from '../testing/live-plan-request-fixture';
import { toPlanRequest } from './live-plan-request-mapping';

describe('toPlanRequest', () => {
  it('reads the store, the asked plan, the kind, the status and the local day', () => {
    expect(toPlanRequest(LIVE_PLAN_REQUEST)).toEqual({
      id: '41',
      storeId: '205',
      storeName: 'صيدلية غنى',
      planName: 'كاش',
      kind: 'downgrade',
      status: 'pending',
      requestedAt: '2026-12-13T12:00:22+03:00',
    });
  });

  it('reads upgrade and renewal as they are', () => {
    expect(toPlanRequest({ ...LIVE_PLAN_REQUEST, requestType: 'upgrade' }).kind).toBe('upgrade');
    expect(toPlanRequest({ ...LIVE_PLAN_REQUEST, requestType: 'renewal' }).kind).toBe('renewal');
  });

  it('reads approved and rejected requests', () => {
    expect(toPlanRequest({ ...LIVE_PLAN_REQUEST, status: 'approved' }).status).toBe('approved');
    expect(toPlanRequest({ ...LIVE_PLAN_REQUEST, status: 'rejected' }).status).toBe('rejected');
  });
});
