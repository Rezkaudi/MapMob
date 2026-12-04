import { buildDeliveryPlatform } from '../testing/delivery-platform-fixture';
import {
  buildDeliveryPlatformConfirmCopy,
  DELIVERY_PLATFORM_FORM_COPY,
} from './delivery-platform-dialog-copy';

describe('delivery platform dialog copy', () => {
  it('words the add dialog as the frame does, with a subtitle about picking the company', () => {
    expect(DELIVERY_PLATFORM_FORM_COPY.create).toEqual({
      heading: 'إضافة منصة طلبات جديدة',
      subheading: 'اختر شركة التوصيل لتظهر كمنصة طلبات ضمن صفحات المتاجر.',
      submitLabel: 'إضافة منصة',
      submitIcon: 'add',
    });
  });

  it('words the edit dialog for the switch and the position only', () => {
    expect(DELIVERY_PLATFORM_FORM_COPY.edit.subheading).toBe(
      'عدّل ترتيب المنصة وحالتها كما تظهر ضمن صفحات المتاجر.',
    );
  });

  it('names the platform in each confirmation', () => {
    const talabat = buildDeliveryPlatform();

    expect(buildDeliveryPlatformConfirmCopy('suspend', talabat)).toMatchObject({
      title: 'تعطيل المنصة',
      question: 'هل أنت متأكد من تعطيل منصة طلبات؟',
      tone: 'danger',
    });
    expect(buildDeliveryPlatformConfirmCopy('activate', talabat)).toMatchObject({
      question: 'هل تريد تفعيل منصة طلبات؟',
      tone: 'success',
    });
    expect(buildDeliveryPlatformConfirmCopy('delete', talabat)).toMatchObject({
      title: 'حذف المنصة',
      confirmLabel: 'حذف المنصة',
    });
  });
});
