import { buildLiveDeliveryPlatform } from '../../../shared/testing/live-delivery-platform-fixture';
import { usedCompanyIds } from './used-company-ids';

describe('usedCompanyIds', () => {
  it('collects the companies platforms already use, from either field the server sends', () => {
    const ids = usedCompanyIds([
      { ...buildLiveDeliveryPlatform({ id: 1 }), store_id: 12 },
      { ...buildLiveDeliveryPlatform({ id: 2 }), store: { id: '13', name: 'x', logo: null } },
      buildLiveDeliveryPlatform({ id: 3 }),
    ]);

    expect([...ids]).toEqual(['12', '13']);
  });
});
