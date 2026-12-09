import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AdminAccessRepository } from '../../features/auth/data/admin-access.repository';
import { AuthRepository } from '../../features/auth/data/auth.repository';
import { InboxRepository } from '../../features/inbox/data/inbox.repository';
import { AuthStorage } from '../../features/auth/data/auth-storage';
import { AuthStore } from '../../features/auth/state/auth.store';
import { AdminShell } from './admin-shell';

const USER = { id: 'user-admin', name: 'أحمد', role: 'Admin', avatarUrl: null, token: 'token' };
let adminAccess = of({ isFullAccess: true, permissions: [] as readonly string[] });

describe('AdminShell', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthRepository, useValue: { signIn: () => of(USER) } },
        { provide: InboxRepository, useValue: { getNotifications: () => of([]) } },
        { provide: AdminAccessRepository, useValue: { getAdminAccess: () => adminAccess } },
      ],
    });
  });

  it('keeps room for the scrollbar so the top bar can match the page inset', () => {
    const fixture = TestBed.createComponent(AdminShell);
    fixture.detectChanges();

    const main: HTMLElement = fixture.nativeElement.querySelector('main');
    expect(main.className).toContain('[scrollbar-gutter:stable]');
  });

  it('renders the sidebar, top bar and a router outlet', () => {
    const fixture = TestBed.createComponent(AdminShell);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-sidebar')).toBeTruthy();
    expect(el.querySelector('app-top-bar')).toBeTruthy();
    expect(el.querySelector('router-outlet')).toBeTruthy();
  });

  it('keeps the scrolling inside main so the page cannot be dragged past the app', () => {
    const fixture = TestBed.createComponent(AdminShell);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const shell = el.querySelector('div') as HTMLElement;
    expect(shell.className).toContain('overflow-hidden');
    // Without min-h-0 the column refuses to shrink and main stops clipping.
    expect(el.querySelector('main')?.parentElement?.className).toContain('min-h-0');
  });

  it('shows the signed-in user in the top bar', () => {
    TestBed.inject(AuthStorage).save({ ...USER, name: 'سارة', role: 'Editor' });
    TestBed.inject(AuthStore);

    const fixture = TestBed.createComponent(AdminShell);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('سارة');
    expect(el.textContent).toContain('Editor');
  });
  it('carries the route progress bar for lazy pages', () => {
    const fixture = TestBed.createComponent(AdminShell);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-route-progress')).toBeTruthy();
  });

  it('shows in the side menu only the pages the role may open, and the settings', () => {
    adminAccess = of({ isFullAccess: false, permissions: ['admin.access', 'places.view'] });

    const fixture = TestBed.createComponent(AdminShell);
    fixture.detectChanges();

    const labels = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('app-sidebar nav a'),
    ).map((link) => link.textContent?.trim());
    expect(labels).toEqual(['الشركات والمتاجر', 'منصات الطلبات و التوصيل', 'الإعدادات']);
    adminAccess = of({ isFullAccess: true, permissions: [] });
  });
});
