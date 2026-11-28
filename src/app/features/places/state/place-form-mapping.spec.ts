import { FormBuilder } from '@angular/forms';
import { createPlaceDetail } from '../testing/place-detail-fixture';
import { createPlaceFormGroup } from './place-form-group';
import { fillPlaceForm, toPlaceFormValue } from './place-form-mapping';

describe('toPlaceFormValue', () => {
  it('fills every field the form shows from the saved place', () => {
    const detail = createPlaceDetail();

    expect(toPlaceFormValue(detail)).toEqual({
      name: detail.name,
      englishName: detail.englishName,
      ownerName: detail.owner.name,
      ownerPhone: detail.owner.phone,
      ownerEmail: detail.owner.email,
      ownerPassword: '',
      mainCategory: detail.mainCategory,
      subCategory: detail.subCategory,
      city: detail.location.city,
      region: detail.location.region,
      address: detail.location.address,
      englishAddress: detail.location.englishAddress,
      latitude: detail.location.latitude,
      longitude: detail.location.longitude,
      phone: detail.contact.phone,
      extraPhone: detail.contact.extraPhone,
      website: detail.contact.website,
      socialAccounts: detail.socialAccounts,
      description: detail.description,
      englishDescription: detail.englishDescription,
      package: detail.subscription.package,
      status: detail.status,
      deliveryLinks: [
        {
          platformId: '1',
          isEnabled: true,
          storeUrl: 'https://beeorder.sy/store/alhayat-pharma',
        },
        { platformId: '3', isEnabled: false, storeUrl: '' },
      ],
    });
  });

});

describe('fillPlaceForm', () => {
  it('makes one link row per saved platform before filling them', () => {
    const form = createPlaceFormGroup(new FormBuilder());

    fillPlaceForm(form, createPlaceDetail());

    expect(form.controls.deliveryLinks.getRawValue()).toEqual([
      { platformId: '1', isEnabled: true, storeUrl: 'https://beeorder.sy/store/alhayat-pharma' },
      { platformId: '3', isEnabled: false, storeUrl: '' },
    ]);
    expect(form.controls.socialAccounts.getRawValue()).toEqual(createPlaceDetail().socialAccounts);
    expect(form.controls.name.value).toBe('صيدلية الحياة');
    expect(form.dirty).toBe(false);
  });
});
