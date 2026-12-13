import { LIVE_GOLD_PLAN } from '../../../shared/testing/live-plan-fixture';
import { buildLiveDeliveryPlatform } from '../../../shared/testing/live-delivery-platform-fixture';
import { LIVE_PLACE_FORM_OPTIONS } from '../testing/live-place-choices-fixture';
import { resolvePlaceIds, toPlaceFormChoices } from './live-place-choices';

describe('live place choices', () => {
  it('reads the categories and governorates with their children', () => {
    const choices = toPlaceFormChoices(LIVE_PLACE_FORM_OPTIONS, [], []);

    expect(choices.mainCategories[0].subCategories).toEqual([{ id: '20', name: 'night pharmacy' }]);
    expect(choices.governorates[0].areas).toEqual([{ id: '7', name: 'tartus city' }]);
  });

  it('names governorates and areas in Arabic when the server sends both languages', () => {
    const choices = toPlaceFormChoices(
      {
        mainCategories: [],
        governorates: [
          {
            id: '6',
            name: { ar: 'طرطوس', en: 'Tartus' },
            areas: [{ id: '7', name: { ar: 'مدينة طرطوس', en: 'tartus city' } }],
          },
        ],
      },
      [],
      [],
    );

    expect(choices.governorates).toEqual([
      { id: '6', name: 'طرطوس', areas: [{ id: '7', name: 'مدينة طرطوس' }] },
    ]);
  });

  it('falls back to the English name when the Arabic one is empty', () => {
    const choices = toPlaceFormChoices(
      { mainCategories: [], governorates: [{ id: '6', name: { ar: '', en: 'Tartus' } }] },
      [],
      [],
    );

    expect(choices.governorates[0].name).toBe('Tartus');
  });

  it('offers the switched-on platforms of the admin list, in their display order', () => {
    const choices = toPlaceFormChoices(
      LIVE_PLACE_FORM_OPTIONS,
      [
        buildLiveDeliveryPlatform({ id: 1, name: 'tawseel', sort_order: 2 }),
        buildLiveDeliveryPlatform({ id: 2, name: 'off', is_active: false }),
        buildLiveDeliveryPlatform({ id: 3, name: 'talabat', sort_order: 1 }),
      ],
      [],
    );

    expect(choices.deliveryPlatforms.map((platform) => platform.id)).toEqual(['3', '1']);
  });

  it('turns the picked names into the ids the server saves', () => {
    const choices = toPlaceFormChoices(LIVE_PLACE_FORM_OPTIONS, [], []);

    expect(
      resolvePlaceIds(choices, {
        mainCategory: 'pharmacy',
        subCategory: 'night pharmacy',
        city: 'tartous Governorate',
        region: 'tartus city',
      }),
    ).toEqual({ mainCategoryId: '8', subCategoryId: '20', governorateId: '6', areaId: '7' });
  });

  it('leaves out what it cannot find', () => {
    const choices = toPlaceFormChoices(LIVE_PLACE_FORM_OPTIONS, [], []);

    expect(
      resolvePlaceIds(choices, { mainCategory: 'x', subCategory: '', city: 'y', region: 'z' }),
    ).toEqual({ mainCategoryId: null, subCategoryId: null, governorateId: null, areaId: null });
  });

  it('offers free and then the active plans by their own names', () => {
    const choices = toPlaceFormChoices(LIVE_PLACE_FORM_OPTIONS, [], [LIVE_GOLD_PLAN]);

    expect(choices.plans.map((plan) => plan.slug)).toEqual(['free', 'golden-plan']);
  });

  it('offers no plans when the admin cannot read them', () => {
    expect(toPlaceFormChoices(LIVE_PLACE_FORM_OPTIONS, [], []).plans).toEqual([]);
  });
});
