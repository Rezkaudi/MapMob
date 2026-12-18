import { buildLiveDeliveryPlatform } from '../../../shared/testing/live-delivery-platform-fixture';
import { buildLiveStoreDeliveryLink } from '../../../shared/testing/live-store-delivery-link-fixture';
import {
  buildDeliveryPlatform,
  buildDeliveryPlatformDraft,
} from '../testing/delivery-platform-fixture';
import {
  toDeliveryPlatformEntry,
  toDeliveryPlatformSummary,
  toEditedDeliveryPlatformForm,
  toLinkedStore,
  toNewDeliveryPlatformForm,
} from './live-delivery-platform-mapping';

describe('toDeliveryPlatformEntry', () => {
  it('reads one name for both, and leaves out what the server does not keep', () => {
    expect(toDeliveryPlatformEntry(buildLiveDeliveryPlatform({ is_active: false }))).toEqual({
      id: '1',
      name: 'tawseel',
      latinName: 'tawseel',
      logoUrl: 'https://api.test/storage/delivery-platforms/tawseel.jpg',
      websiteUrl: '',
      companyId: null,
      linkedStoreCount: null,
      referralCount: null,
      status: 'suspended',
      sortOrder: 1,
      createdAt: '2026-10-14T18:45:56+00:00',
    });
  });

  it('reads the web address when the server sends one', () => {
    const platform = { ...buildLiveDeliveryPlatform(), website_url: 'https://talabat.com' };

    expect(toDeliveryPlatformEntry(platform).websiteUrl).toBe('https://talabat.com');
  });

  it('names the platform after its delivery company once the server links them', () => {
    const entry = toDeliveryPlatformEntry({
      ...buildLiveDeliveryPlatform({ name: 'old', logo: null }),
      store_id: 12,
      store: { id: 12, name: 'شركة مكوك', logo: 'https://api.test/makkouk.png' },
    });

    expect([entry.companyId, entry.name, entry.logoUrl]).toEqual([
      '12',
      'شركة مكوك',
      'https://api.test/makkouk.png',
    ]);
  });

  it('reads the linked store count and the referral count of each platform', () => {
    const entry = toDeliveryPlatformEntry(
      buildLiveDeliveryPlatform({ storeCount: 3, clickCount: 12 }),
    );

    expect([entry.linkedStoreCount, entry.referralCount]).toEqual([3, 12]);
  });

  it('puts a platform with no position at zero', () => {
    expect(toDeliveryPlatformEntry(buildLiveDeliveryPlatform({ sort_order: null })).sortOrder).toBe(
      0,
    );
  });
});

describe('toDeliveryPlatformSummary', () => {
  it('reads the referrals, the most used platform and the linked stores', () => {
    const summary = toDeliveryPlatformSummary({
      total: 2,
      active: 2,
      inactive: 0,
      clickCount: 7,
      linkedStoreCount: 1,
      topPlatform: { id: '37', name: 'مكوك' },
    });

    expect(summary).toEqual({
      referralCount: 7,
      mostUsedPlatform: { id: '37', name: 'مكوك', latinName: 'مكوك' },
      linkedStoreCount: 1,
      activeCount: 2,
      platformCount: 2,
    });
  });

  it('fills the active and total counts, and leaves the rest unknown', () => {
    expect(toDeliveryPlatformSummary({ total: 5, active: 3, inactive: 2 })).toEqual({
      referralCount: null,
      mostUsedPlatform: null,
      linkedStoreCount: null,
      activeCount: 3,
      platformCount: 5,
    });
  });
});

describe('toNewDeliveryPlatformForm', () => {
  it('links the picked company and sends only the switch and the position, as the server reads the rest from the place', () => {
    const form = toNewDeliveryPlatformForm(
      buildDeliveryPlatformDraft({ companyId: '12', status: 'suspended', sortOrder: 5 }),
    );

    expect(form.get('store_id')).toBe('12');
    expect(form.get('is_active')).toBe('0');
    expect(form.get('sort_order')).toBe('5');
    for (const copied of ['name[ar]', 'name[en]', 'website_url', 'logo', '_method']) {
      expect(form.has(copied)).toBe(false);
    }
  });
});

describe('toEditedDeliveryPlatformForm', () => {
  it('changes only the switch and the position of a platform linked to a company', () => {
    const saved = buildDeliveryPlatform({ latinName: 'Makkouk', companyId: '12' });

    const form = toEditedDeliveryPlatformForm(
      buildDeliveryPlatformDraft({ status: 'active', sortOrder: 3 }),
      saved,
    );

    expect(form.get('_method')).toBe('PUT');
    expect(form.get('store_id')).toBe('12');
    expect(form.has('name[ar]')).toBe(false);
    expect(form.has('name[en]')).toBe(false);
    expect(form.has('website_url')).toBe(false);
    expect(form.get('is_active')).toBe('1');
    expect(form.get('sort_order')).toBe('3');
  });

  it('sends back the saved name of a platform added before companies', () => {
    const form = toEditedDeliveryPlatformForm(
      buildDeliveryPlatformDraft({ companyId: null }),
      buildDeliveryPlatform({ companyId: null, latinName: 'x delivery' }),
    );

    expect(form.has('store_id')).toBe(false);
    expect(form.get('name[en]')).toBe('x delivery');
  });
});

describe('toLinkedStore', () => {
  it('builds the dialog row from the store page and its link to the platform', () => {
    const store = {
      id: '4',
      name: 'مطعم المدينة',
      logoUrl: null,
      mainCategory: { id: '1', name: 'مطاعم' },
      location: {
        governorate: { id: '1', name: 'دمشق' },
        area: { id: '1', name: 'داريا' },
      },
    };

    expect(toLinkedStore(store, buildLiveStoreDeliveryLink({ storeId: '4' }))).toEqual({
      id: '4',
      name: 'مطعم المدينة',
      logoUrl: null,
      category: { id: '1', name: 'مطاعم' },
      governorate: { id: '1', name: 'دمشق' },
      area: { id: '1', name: 'داريا' },
      storeUrl: 'https://tawseel.com/store/1',
      linkedAt: '2026-10-14T19:01:49+00:00',
    });
  });
});
