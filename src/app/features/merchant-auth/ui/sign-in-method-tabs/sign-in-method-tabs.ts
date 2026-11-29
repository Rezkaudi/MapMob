import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { SignInMethod } from '../../models/sign-in-method';

interface SignInTab {
  readonly method: SignInMethod;
  readonly label: string;
  /** Measured from the login-2 frame. */
  readonly width: string;
}

/** Email comes first in markup, so RTL puts it on the right as the frame does. */
const TABS: readonly SignInTab[] = [
  { method: 'email', label: 'البريد الالكتروني', width: 'w-[200px]' },
  { method: 'phone', label: 'رقم الهاتف', width: 'w-[180px]' },
];

@Component({
  selector: 'app-sign-in-method-tabs',
  templateUrl: './sign-in-method-tabs.html',
  host: { class: 'flex', role: 'tablist' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignInMethodTabs {
  readonly method = input.required<SignInMethod>();
  readonly methodChange = output<SignInMethod>();

  protected readonly tabs = TABS;
}
