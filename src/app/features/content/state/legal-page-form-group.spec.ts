import { createLegalPageFormGroup, toLegalPageDraft } from './legal-page-form-group';

describe('createLegalPageFormGroup', () => {
  it('needs both titles and the Arabic body with real text; the English body is optional', () => {
    const form = createLegalPageFormGroup();

    form.setValue({ title: '   ', englishTitle: ' ', body: '', englishBody: '' });
    expect(form.controls.title.invalid).toBe(true);
    expect(form.controls.englishTitle.invalid).toBe(true);
    expect(form.controls.body.invalid).toBe(true);
    expect(form.controls.englishBody.valid).toBe(true);

    form.setValue({ title: 'الشروط', englishTitle: 'Terms', body: '<p>نص</p>', englishBody: '' });
    expect(form.valid).toBe(true);
  });

  it('turns the form into what is saved, with a trimmed title', () => {
    const form = createLegalPageFormGroup();
    form.setValue({
      title: '  الشروط  ',
      englishTitle: ' Terms ',
      body: '<p>نص</p>',
      englishBody: '<p>Text</p>',
    });

    expect(toLegalPageDraft(form.getRawValue())).toEqual({
      title: 'الشروط',
      englishTitle: 'Terms',
      body: '<p>نص</p>',
      englishBody: '<p>Text</p>',
    });
  });
});
