import { buildPlaceSaveRequest } from '../testing/place-save-request-fixture';
import { toLiveStoreForm } from './live-store-form';

const IDS = { mainCategoryId: '8', subCategoryId: null, governorateId: '6', areaId: '7' };

describe('toLiveStoreForm', () => {
  it('writes a new place in the field names the server saves', () => {
    const form = toLiveStoreForm(buildPlaceSaveRequest().value, IDS, 'create');

    expect(form.get('name[ar]')).toBe('صيدلية الأمل');
    expect(form.get('name[en]')).toBe('صيدلية الأمل');
    expect(form.get('mainCategoryId')).toBe('8');
    expect(form.get('governorateId')).toBe('6');
    expect(form.get('areaId')).toBe('7');
    expect(form.get('address[ar]')).toBe('شارع الثورة');
    expect(form.get('description[ar]')).toBe('صيدلية مناوبة');
    expect(form.get('latitude')).toBe('34.89');
    expect(form.get('phone')).toBe('0932222222');
    expect(form.get('whatsapp')).toBe('0932222222');
    expect(form.get('socialLinks[0][platform]')).toBe('whatsapp');
    expect(form.get('socialLinks[0][url]')).toBe('https://wa.me/0932222222');
    expect(form.has('socialLinks[1][platform]')).toBe(false);
    expect(form.has('facebook')).toBe(false);
    expect(form.get('status')).toBe('active');
    expect(form.get('ownerName')).toBe('أحمد');
    expect(form.get('ownerPhone')).toBe('0931111111');
    expect(form.get('ownerEmail')).toBe('owner@example.com');
    expect(form.get('ownerPassword')).toBe('secret-123');
    expect(form.has('subCategoryId')).toBe(false);
    expect(form.has('_method')).toBe(false);
  });

  it('sends the English name, address and description the admin typed', () => {
    const value = {
      ...buildPlaceSaveRequest().value,
      englishName: 'Al Amal Pharmacy',
      englishAddress: 'Al Thawra Street',
      englishDescription: 'Open all night',
    };

    const form = toLiveStoreForm(value, IDS, 'create');

    expect(form.get('name[en]')).toBe('Al Amal Pharmacy');
    expect(form.get('address[en]')).toBe('Al Thawra Street');
    expect(form.get('description[en]')).toBe('Open all night');
  });

  it('leaves English out of an update when it is empty, so the saved English stays', () => {
    const form = toLiveStoreForm(buildPlaceSaveRequest().value, IDS, 'update');

    expect(form.get('name[ar]')).toBe('صيدلية الأمل');
    expect(form.has('name[en]')).toBe(false);
    expect(form.has('address[en]')).toBe(false);
    expect(form.has('description[en]')).toBe(false);
  });

  it('sends the owner name on an update, and no sign-in fields without a new password', () => {
    const value = {
      ...buildPlaceSaveRequest().value,
      ownerName: ' أحمد الجديد ',
      ownerPassword: '',
    };

    const form = toLiveStoreForm(value, IDS, 'update');

    expect(form.get('_method')).toBe('PUT');
    expect(form.get('ownerName')).toBe('أحمد الجديد');
    expect(form.has('ownerPhone')).toBe(false);
    expect(form.has('ownerEmail')).toBe(false);
    expect(form.has('ownerPassword')).toBe(false);
  });

  it('never sends the merchant email or phone on an update, even when they changed', () => {
    const value = {
      ...buildPlaceSaveRequest().value,
      ownerEmail: 'new@example.com',
      ownerPhone: '0939999999',
      ownerPassword: '',
    };

    const form = toLiveStoreForm(value, IDS, 'update');

    expect(form.has('ownerEmail')).toBe(false);
    expect(form.has('ownerPhone')).toBe(false);
    expect(form.has('ownerPassword')).toBe(false);
  });

  it('sends a new merchant password on an update when one is typed', () => {
    const value = { ...buildPlaceSaveRequest().value, ownerPassword: 'Fresh-Pass9' };

    const form = toLiveStoreForm(value, IDS, 'update');

    expect(form.get('ownerPassword')).toBe('Fresh-Pass9');
    expect(form.has('ownerEmail')).toBe(false);
  });

  it('repeats the new password as its confirmation, which the server asks for on an update', () => {
    const value = { ...buildPlaceSaveRequest().value, ownerPassword: 'Fresh-Pass9' };

    const form = toLiveStoreForm(value, IDS, 'update');

    expect(form.get('ownerPassword_confirmation')).toBe('Fresh-Pass9');
  });

  it('sends no password confirmation when no new password is typed', () => {
    const value = { ...buildPlaceSaveRequest().value, ownerPassword: '' };

    const form = toLiveStoreForm(value, IDS, 'update');

    expect(form.has('ownerPassword_confirmation')).toBe(false);
  });

  it('sends a suspended place in the server word', () => {
    const value = { ...buildPlaceSaveRequest().value, status: 'suspended' as const };

    expect(toLiveStoreForm(value, IDS, 'create').get('status')).toBe('inactive');
  });

  it('clears the single contact fields on an update when their card was removed', () => {
    const form = toLiveStoreForm(buildPlaceSaveRequest().value, IDS, 'update');

    expect(form.get('whatsapp')).toBe('0932222222');
    expect(form.get('facebook')).toBe('');
    expect(form.get('instagram')).toBe('');
    expect(form.get('telegram')).toBe('');
  });
});
