import { buildLiveDeliveryPlatform } from '../../../shared/testing/live-delivery-platform-fixture';
import { buildLiveStoreDeliveryLink } from '../../../shared/testing/live-store-delivery-link-fixture';
import {
  buildDeliveryCompanyDetail,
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

  it('puts a platform with no position at zero', () => {
    expect(toDeliveryPlatformEntry(buildLiveDeliveryPlatform({ sort_order: null })).sortOrder).toBe(
      0,
    );
  });
});

describe('toDeliveryPlatformSummary', () => {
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
  it("links the picked company, and copies its names, website and logo for today's server", () => {
    const logo = new File(['x'], 'logo.png', { type: 'image/png' });

    const form = toNewDeliveryPlatformForm(
      buildDeliveryPlatformDraft({ status: 'suspended', sortOrder: 5 }),
      buildDeliveryCompanyDetail(),
      logo,
    );

    expect(form.get('store_id')).toBe('12');
    expect(form.get('name[ar]')).toBe('شركة مكوك');
    expect(form.get('name[en]')).toBe('Makkouk');
    expect(form.get('website_url')).toBe('https://makkouk.com');
    expect(form.get('is_active')).toBe('0');
    expect(form.get('sort_order')).toBe('5');
    expect(form.get('logo')).toBeInstanceOf(File);
    expect(form.has('_method')).toBe(false);
  });

  it('leaves out a website and a logo the company does not have', () => {
    const form = toNewDeliveryPlatformForm(
      buildDeliveryPlatformDraft(),
      buildDeliveryCompanyDetail({ websiteUrl: null }),
      null,
    );

    expect(form.has('website_url')).toBe(false);
    expect(form.has('logo')).toBe(false);
  });
});

describe('toEditedDeliveryPlatformForm', () => {
  it('changes only the switch and the position, and keeps the saved name and link', () => {
    const saved = buildDeliveryPlatform({ latinName: 'Makkouk', companyId: '12' });

    const form = toEditedDeliveryPlatformForm(
      buildDeliveryPlatformDraft({ status: 'active', sortOrder: 3 }),
      saved,
    );

    expect(form.get('_method')).toBe('PUT');
    expect(form.get('store_id')).toBe('12');
    expect(form.has('name[ar]')).toBe(false);
    expect(form.get('name[en]')).toBe('Makkouk');
    expect(form.get('is_active')).toBe('1');
    expect(form.get('sort_order')).toBe('3');
  });

  it('sends no company for a platform added before companies', () => {
    const form = toEditedDeliveryPlatformForm(
      buildDeliveryPlatformDraft({ companyId: null }),
      buildDeliveryPlatform({ companyId: null }),
    );

    expect(form.has('store_id')).toBe(false);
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
