import { DeliveryLink } from '../../../shared/models/delivery-link';
import { LiveOwnerDeliveryPlatform } from './live-owner-delivery-platform';
import { withEveryDeliveryPlatform } from './with-every-delivery-platform';

const BEE_ORDER: LiveOwnerDeliveryPlatform = {
  id: '1',
  name: 'BeeOrder',
  logo: 'bee.png',
  isActive: true,
};
const TALABAT: LiveOwnerDeliveryPlatform = { id: '2', name: 'Talabat', logo: null, isActive: true };
const OLD_APP: LiveOwnerDeliveryPlatform = {
  id: '3',
  name: 'Old app',
  logo: null,
  isActive: false,
};

const SAVED_BEE_ORDER_LINK: DeliveryLink = {
  platform: { id: '1', name: 'BeeOrder', latinName: 'BeeOrder', logoUrl: 'bee.png' },
  isEnabled: true,
  storeUrl: 'https://beeorder.sy/store/a',
};

describe('withEveryDeliveryPlatform', () => {
  it('adds an empty, switched-off link for each active platform the place has no link on', () => {
    expect(withEveryDeliveryPlatform([SAVED_BEE_ORDER_LINK], [BEE_ORDER, TALABAT])).toEqual([
      SAVED_BEE_ORDER_LINK,
      {
        platform: { id: '2', name: 'Talabat', latinName: 'Talabat', logoUrl: null },
        isEnabled: false,
        storeUrl: null,
      },
    ]);
  });

  it('leaves out a switched-off platform unless the place already has a link on it', () => {
    const oldLink: DeliveryLink = {
      platform: { id: '3', name: 'Old app', latinName: 'Old app', logoUrl: null },
      isEnabled: false,
      storeUrl: 'https://old.example.com/a',
    };

    expect(withEveryDeliveryPlatform([], [OLD_APP])).toEqual([]);
    expect(withEveryDeliveryPlatform([oldLink], [OLD_APP])).toEqual([oldLink]);
  });
});
