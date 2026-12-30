/** The words the admin and merchant frames put on the offer's name and description. */
export interface OfferLanguageCopy {
  readonly titleLabel: string;
  readonly englishTitleLabel: string;
  readonly englishTitlePlaceholder: string;
  readonly isEnglishTitleRequired: boolean;
  readonly descriptionLabel: string;
  /** null: the frame has one description box. */
  readonly englishDescriptionLabel: string | null;
  readonly englishDescriptionPlaceholder: string;
  /** The admin frame writes the English box's hint in Arabic, so it reads right to left. */
  readonly isEnglishDescriptionPlaceholderArabic: boolean;
}

export const ADMIN_OFFER_LANGUAGE_COPY: OfferLanguageCopy = {
  titleLabel: 'اسم العرض بالعربي',
  englishTitleLabel: 'اسم العرض بالإنكليزي',
  englishTitlePlaceholder: 'New offer',
  isEnglishTitleRequired: false,
  descriptionLabel: 'وصف العرض بالعربي',
  englishDescriptionLabel: 'وصف العرض بالإنكليزي',
  englishDescriptionPlaceholder: 'اكتب وصفاً موجزاً عن العرض بالإنكليزي...',
  isEnglishDescriptionPlaceholderArabic: true,
};

export const MERCHANT_OFFER_LANGUAGE_COPY: OfferLanguageCopy = {
  titleLabel: 'اسم العرض عربي',
  englishTitleLabel: 'اسم العرض إنكليزي',
  englishTitlePlaceholder: '30% off all products',
  isEnglishTitleRequired: true,
  descriptionLabel: 'وصف العرض عربي',
  englishDescriptionLabel: 'وصف العرض إنكليزي',
  englishDescriptionPlaceholder: 'Write a short description of the offer...',
  isEnglishDescriptionPlaceholderArabic: false,
};
