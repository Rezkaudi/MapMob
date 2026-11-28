/** The two name labels: the admin frame says «اسم المنتج», the merchant one «اسم المنتج أو الخدمة». */
export interface ProductNameLabels {
  readonly arabic: string;
  readonly english: string;
}

export const ADMIN_PRODUCT_NAME_LABELS: ProductNameLabels = {
  arabic: 'اسم المنتج بالعربي',
  english: 'اسم المنتج بالانكليزي',
};

export const MERCHANT_PRODUCT_NAME_LABELS: ProductNameLabels = {
  arabic: 'اسم المنتج أو الخدمة عربي',
  english: 'اسم المنتج أو الخدمة انكليزي',
};
