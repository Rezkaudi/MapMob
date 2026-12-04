import {
  createDeliveryPlatformFormGroup,
  readDeliveryPlatformDraft,
} from './delivery-platform-form-group';

describe('createDeliveryPlatformFormGroup', () => {
  it('opens the add form with no company, the platform on and no position', () => {
    const form = createDeliveryPlatformFormGroup(null);

    expect(form.getRawValue()).toEqual({ companyId: '', status: 'active', sortOrder: '' });
    expect(form.controls.companyId.hasError('required')).toBe(true);
  });

  it('opens the edit form on the saved values, with the company locked', () => {
    const form = createDeliveryPlatformFormGroup({
      companyId: '12',
      status: 'suspended',
      sortOrder: 3,
    });

    expect(form.getRawValue()).toEqual({ companyId: '12', status: 'suspended', sortOrder: '3' });
    expect(form.controls.companyId.disabled).toBe(true);
    expect(form.valid).toBe(true);
  });

  it('keeps an edit valid for a platform added before companies', () => {
    const form = createDeliveryPlatformFormGroup({
      companyId: null,
      status: 'active',
      sortOrder: 1,
    });

    expect(form.valid).toBe(true);
  });

  it('wants a whole position from 1 when one is typed', () => {
    const form = createDeliveryPlatformFormGroup(null);

    form.controls.sortOrder.setValue('0');
    expect(form.controls.sortOrder.valid).toBe(false);
    form.controls.sortOrder.setValue('12');
    expect(form.controls.sortOrder.valid).toBe(true);
  });
});

describe('readDeliveryPlatformDraft', () => {
  it('reads the picked company, the switch and the typed position', () => {
    const form = createDeliveryPlatformFormGroup(null);
    form.setValue({ companyId: '12', status: 'suspended', sortOrder: ' 4 ' });

    expect(readDeliveryPlatformDraft(form, 8)).toEqual({
      companyId: '12',
      status: 'suspended',
      sortOrder: 4,
    });
  });

  it('uses the suggested position when none is typed, and no company for an old platform', () => {
    const form = createDeliveryPlatformFormGroup({
      companyId: null,
      status: 'active',
      sortOrder: 1,
    });
    form.controls.sortOrder.setValue('');

    expect(readDeliveryPlatformDraft(form, 8)).toEqual({
      companyId: null,
      status: 'active',
      sortOrder: 8,
    });
  });
});
