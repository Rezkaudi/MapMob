import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AppIcon } from '../../../../shared/ui/app-icon/app-icon';
import { GameQuestionErrors } from '../../state/game-form-errors';
import { createQuestionGroup } from '../../state/game-form-group';
import { GAME_QUESTION_LANGUAGES, GameQuestionField } from './game-question-field';

const CONTROL_CLASSES =
  'block h-[42px] w-full rounded border border-text-secondary bg-white px-3 py-2 text-start text-[16px]/[24px] text-text-primary outline-none placeholder:text-[#94a3b8] focus:border-primary aria-invalid:border-closed';

/** One question of the game form: its text and the two choices players vote on, in Arabic and English. */
@Component({
  selector: 'app-game-question-fields',
  imports: [AppIcon, NgTemplateOutlet, ReactiveFormsModule],
  templateUrl: './game-question-fields.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameQuestionFields {
  readonly group = input.required<FormGroup<ReturnType<typeof createQuestionGroup>['controls']>>();
  /** Zero-based; the frame writes it from 1. */
  readonly index = input.required<number>();
  readonly errors = input.required<GameQuestionErrors>();
  readonly canRemove = input<boolean>(false);
  readonly remove = output<void>();

  protected readonly lastQuestionHint = 'يجب أن تحتوي اللعبة على سؤال واحد على الأقل';

  protected readonly controlClasses = CONTROL_CLASSES;
  protected readonly languages = GAME_QUESTION_LANGUAGES;

  protected errorOf(field: GameQuestionField): string | null {
    return this.errors()[field.control];
  }
}
