import { resizeDeliveryLinks } from '../../../shared/forms/delivery-link-form';
import { PlaceDetail } from '../models/place-detail';
import { PlaceFormGroup, PlaceFormValue } from './place-form-group';

/** The saved place as the form holds it. */
export function toPlaceFormValue(detail: PlaceDetail): PlaceFormValue {
  const { owner, contact, location, subscription } = detail;
  return {
    name: detail.name,
    englishName: detail.englishName,
    ownerName: owner.name,
    ownerPhone: owner.phone,
    ownerEmail: owner.email,
    ownerPassword: '',
    mainCategory: detail.mainCategory,
    subCategory: detail.subCategory,
    city: location.city,
    region: location.region,
    address: location.address,
    englishAddress: location.englishAddress,
    latitude: location.latitude,
    longitude: location.longitude,
    phone: contact.phone,
    extraPhone: contact.extraPhone,
    website: contact.website,
    whatsapp: contact.whatsapp,
    useMainPhoneForWhatsapp: contact.whatsapp === contact.phone,
    facebook: contact.facebook,
    instagram: contact.instagram,
    telegram: contact.telegram,
    description: detail.description,
    englishDescription: detail.englishDescription,
    package: subscription.package,
    status: detail.status,
    deliveryLinks: detail.deliveryLinks.map((link) => ({
      platformId: link.platform.id,
      isEnabled: link.isEnabled,
      storeUrl: link.storeUrl ?? '',
    })),
  };
}

/** Puts the saved place in the form and marks it untouched. */
export function fillPlaceForm(form: PlaceFormGroup, detail: PlaceDetail): void {
  resizeDeliveryLinks(form.controls.deliveryLinks, detail.deliveryLinks.length);
  form.reset(toPlaceFormValue(detail));
}
