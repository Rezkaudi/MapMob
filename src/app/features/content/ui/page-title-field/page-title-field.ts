import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { touchedError } from '../../../../shared/forms/touched-error';
import { ContentFieldLabel } from '../content-field-label/content-field-label';
import { PAGE_TITLE_LANGUAGES, PageTitleLanguageKey } from './page-title-language';

/** "عنوان الصفحة": the first fields of every content page editor, one per language. */
@Component({
  selector: 'app-page-title-field',
  imports: [ContentFieldLabel, ReactiveFormsModule],
  templateUrl: './page-title-field.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.Default,
})
export class PageTitleField {
  readonly control = input.required<FormControl<string>>();
  readonly language = input<PageTitleLanguageKey>('ar');
  readonly isRequired = input<boolean>(true);

  protected readonly languageCopy = computed(() => PAGE_TITLE_LANGUAGES[this.language()]);

  protected get error(): string | null {
    return touchedError(this.control(), this.languageCopy().missingMessage);
  }
}
