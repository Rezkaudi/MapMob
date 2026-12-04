import { findDeliveryPlatformFieldErrors } from './delivery-platform-field-errors';
import { createDeliveryPlatformFormGroup } from './delivery-platform-form-group';

describe('findDeliveryPlatformFieldErrors', () => {
  it('says nothing before the admin has been in a field', () => {
    expect(findDeliveryPlatformFieldErrors(createDeliveryPlatformFormGroup(null))).toEqual({
      companyId: null,
      sortOrder: null,
    });
  });

  it('asks for the company and a whole position once touched', () => {
    const form = createDeliveryPlatformFormGroup(null);
    form.controls.sortOrder.setValue('x');
    form.markAllAsTouched();

    expect(findDeliveryPlatformFieldErrors(form)).toEqual({
      companyId: 'اختر شركة التوصيل',
      sortOrder: 'أدخل رقماً صحيحاً من 1 فأكثر',
    });
  });
});
