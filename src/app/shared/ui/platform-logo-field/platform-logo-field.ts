import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { PICTURE_RULES } from '../../files/picture-rules';
import { FileDropzone } from '../file-dropzone/file-dropzone';
import { FileRules, findFileError } from '../media-picker/file-rules';

/** Stands in for a file name when the logo came back from the server. */
const SAVED_LOGO_LABEL = 'الشعار الحالي';
const PICTURE_HINT = 'الحد الأقصى لحجم الصورة 5 ميجابايت (JPG, PNG)';

/** A dashed drop zone for one logo or icon, or the picked picture with a remove button. */
@Component({
  selector: 'app-platform-logo-field',
  imports: [FileDropzone],
  templateUrl: './platform-logo-field.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformLogoField {
  readonly savedUrl = input<string | null>(null);
  readonly hint = input<string>(PICTURE_HINT);
  readonly rules = input<FileRules>(PICTURE_RULES);
  readonly picked = output<File>();
  readonly removed = output<void>();

  protected readonly accept = computed(() => this.rules().accepted.join(','));
  protected readonly previewUrl = linkedSignal(() => this.savedUrl());
  protected readonly pickedName = signal('');
  protected readonly previewName = computed(() => this.pickedName() || SAVED_LOGO_LABEL);
  protected readonly error = signal<string | null>(null);
  private readonly createdUrls = new Set<string>();

  constructor() {
    // The object URLs are ours to create, so they are ours to release.
    inject(DestroyRef).onDestroy(() => this.createdUrls.forEach((url) => URL.revokeObjectURL(url)));
  }

  protected pick(files: readonly File[]): void {
    const [file] = files;
    if (!file) {
      return;
    }
    const error = findFileError(file, this.rules());
    this.error.set(error);
    if (error) {
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    this.createdUrls.add(previewUrl);
    this.previewUrl.set(previewUrl);
    this.pickedName.set(file.name);
    this.picked.emit(file);
  }

  protected remove(): void {
    this.previewUrl.set(null);
    this.pickedName.set('');
    this.removed.emit();
  }
}
