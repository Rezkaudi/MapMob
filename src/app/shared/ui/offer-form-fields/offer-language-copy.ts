/** The words the admin and merchant frames put on the offer's name and description. */
export interface OfferLanguageCopy {
  readonly titleLabel: string;
  readonly englishTitleLabel: string;
  readonly isEnglishTitleRequired: boolean;
  readonly descriptionLabel: string;
  /** null: the frame has one description box. */
  readonly englishDescriptionLabel: string | null;
}

export const ADMIN_OFFER_LANGUAGE_COPY: OfferLanguageCopy = {
  titleLabel: 'اسم العرض بالعربي',
  englishTitleLabel: 'اسم العرض بالانكليزي',
  isEnglishTitleRequired: false,
  descriptionLabel: 'وصف العرض',
  englishDescriptionLabel: null,
};

export const MERCHANT_OFFER_LANGUAGE_COPY: OfferLanguageCopy = {
  titleLabel: 'اسم العرض عربي',
  englishTitleLabel: 'اسم العرض انكليزي',
  isEnglishTitleRequired: true,
  descriptionLabel: 'وصف العرض عربي',
  englishDescriptionLabel: 'وصف العرض انكليزي',
};
