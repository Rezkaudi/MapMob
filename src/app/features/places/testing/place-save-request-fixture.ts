import { PlaceSaveRequest } from '../models/place-save-request';
import { createDefaultWeek } from '../models/working-day';

export function buildPlaceSaveRequest(overrides: Partial<PlaceSaveRequest> = {}): PlaceSaveRequest {
  return {
    value: {
      name: 'صيدلية الأمل',
      englishName: '',
      ownerName: 'أحمد',
      ownerPhone: '0931111111',
      ownerEmail: 'owner@example.com',
      ownerPassword: 'secret-123',
      mainCategory: 'pharmacy',
      subCategory: '',
      city: 'tartous Governorate',
      region: 'tartus city',
      address: 'شارع الثورة',
      englishAddress: '',
      latitude: 34.89,
      longitude: 35.88,
      phone: '0932222222',
      extraPhone: '',
      website: '',
      socialAccounts: [
        { platformKey: 'whatsapp', links: [{ type: 'page', url: 'https://wa.me/0932222222' }] },
        { platformKey: 'facebook', links: [{ type: 'page', url: '  ' }] },
      ],
      description: 'صيدلية مناوبة',
      englishDescription: '',
      package: 'free',
      status: 'active',
      deliveryLinks: [],
    },
    week: createDefaultWeek(),
    images: [],
    videos: [],
    products: [],
    previousPackage: null,
    saved: null,
    ...overrides,
  };
}
