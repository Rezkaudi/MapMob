import { FREE_PLACE_PLAN } from '../models/place-plan';
import { FREE_PLAN_LIMITS } from '../models/place-plan-choice';
import { KNOWN_DELIVERY_PLATFORMS } from '../models/known-delivery-platforms';
import { PlaceFormChoices } from '../models/place-form-choices';

const CATEGORY_OPTIONS: readonly string[] = ['صيدلية', 'مطعم', 'مقهى', 'سوبر ماركت', 'عيادة'];
const CITY_OPTIONS: readonly string[] = ['الرياض', 'جدة', 'الدمام', 'طرطوس'];
const REGION_OPTIONS: readonly string[] = ['المركز', 'الشمال', 'الجنوب', 'الشرق', 'الغرب'];

/** Test form choices: every city offers every region, as the form did before the server. */
export const PLACE_FORM_CHOICES_FIXTURE: PlaceFormChoices = {
  mainCategories: CATEGORY_OPTIONS.map((name) => ({ id: name, name, subCategories: [] })),
  governorates: CITY_OPTIONS.map((name) => ({
    id: name,
    name,
    areas: REGION_OPTIONS.map((region) => ({ id: region, name: region })),
  })),
  deliveryPlatforms: KNOWN_DELIVERY_PLATFORMS,
  plans: [
    { ...FREE_PLACE_PLAN, limits: FREE_PLAN_LIMITS },
    {
      slug: 'golden-plan',
      name: 'الباقة الذهبية',
      tone: 'premium',
      limits: { products: 50, images: 100, videos: 20 },
    },
  ],
};
