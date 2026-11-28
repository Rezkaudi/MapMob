import { FileRules } from '../ui/media-picker/file-rules';

const MEGABYTE = 1024 * 1024;
const MAX_ICON_MEGABYTES = 2;

/** "PNG, JPG, SVG, WEBP (128x128)", the icon of a social platform. */
export const ICON_RULES: FileRules = {
  maxBytes: MAX_ICON_MEGABYTES * MEGABYTE,
  accepted: ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'],
  typeMessage: 'يُسمح بصيغ PNG و JPG و SVG و WEBP فقط',
  sizeMessage: 'الحد الأقصى لحجم الأيقونة 2 ميجابايت',
};

export const ICON_HINT = 'PNG, JPG, SVG, WEBP (128x128)';
