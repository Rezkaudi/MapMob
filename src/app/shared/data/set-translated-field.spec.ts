import { setTranslatedField, setTranslatedFieldOrArabic } from './set-translated-field';

describe('setTranslatedField', () => {
  it('sends both languages', () => {
    const form = new FormData();
    setTranslatedField(form, 'title', 'خصم', 'Discount');
    expect(form.get('title[ar]')).toBe('خصم');
    expect(form.get('title[en]')).toBe('Discount');
  });

  it('leaves English out when it is empty, so a save never wipes the saved English', () => {
    const form = new FormData();
    setTranslatedField(form, 'title', 'خصم', '  ');
    expect(form.get('title[ar]')).toBe('خصم');
    expect(form.has('title[en]')).toBe(false);
  });
});

describe('setTranslatedFieldOrArabic', () => {
  it('sends the Arabic words as English when English is empty, for fields the server needs in both', () => {
    const form = new FormData();
    setTranslatedFieldOrArabic(form, 'name', 'مطاعم', '');
    expect(form.get('name[en]')).toBe('مطاعم');
  });

  it('sends the English words when they are typed', () => {
    const form = new FormData();
    setTranslatedFieldOrArabic(form, 'name', 'مطاعم', 'Restaurants');
    expect(form.get('name[en]')).toBe('Restaurants');
  });
});
