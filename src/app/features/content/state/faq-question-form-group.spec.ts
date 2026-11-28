import {
  FAQ_ANSWER_MAX_LENGTH,
  createFaqQuestionFormGroup,
  toFaqQuestionDraft,
} from './faq-question-form-group';

describe('createFaqQuestionFormGroup', () => {
  it('needs a question and an answer of at most 250 characters', () => {
    const form = createFaqQuestionFormGroup();
    expect(FAQ_ANSWER_MAX_LENGTH).toBe(250);

    form.setValue({ question: ' ', englishQuestion: '', answer: '', englishAnswer: '' });
    expect(form.controls.question.invalid).toBe(true);
    expect(form.controls.answer.invalid).toBe(true);
    expect(form.controls.englishQuestion.valid).toBe(true);

    form.setValue({
      question: 'سؤال؟',
      englishQuestion: '',
      answer: 'ج'.repeat(251),
      englishAnswer: 'a'.repeat(251),
    });
    expect(form.controls.answer.hasError('maxlength')).toBe(true);
    expect(form.controls.englishAnswer.hasError('maxlength')).toBe(true);
    form.controls.englishAnswer.setValue('');

    form.controls.answer.setValue('ج'.repeat(250));
    expect(form.valid).toBe(true);
  });

  it('trims the draft', () => {
    expect(
      toFaqQuestionDraft({
        question: ' سؤال؟ ',
        englishQuestion: ' Question? ',
        answer: ' جواب ',
        englishAnswer: ' Answer ',
      }),
    ).toEqual({
      question: 'سؤال؟',
      englishQuestion: 'Question?',
      answer: 'جواب',
      englishAnswer: 'Answer',
    });
  });
});
