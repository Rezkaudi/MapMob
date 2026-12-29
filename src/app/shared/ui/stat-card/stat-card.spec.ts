import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StatCard } from './stat-card';

@Component({
  imports: [StatCard],
  template: `<app-stat-card icon="reviews" label="إجمالي التقييمات" value="3,000" />`,
})
class HostComponent {}

@Component({
  imports: [StatCard],
  template: `<app-stat-card
    icon="users"
    label="إجمالي المستخدمين"
    value="173,000"
    delta="320 جديد"
  />`,
})
class HostWithDeltaComponent {}

@Component({
  imports: [StatCard],
  template: `<app-stat-card icon="users" label="إجمالي المستخدمين" value="0" [isLoading]="true" />`,
})
class HostLoadingComponent {}

@Component({
  imports: [StatCard],
  template: `<app-stat-card icon="star-rounded" label="مبلغ عنها" value="4" alert="تتطلب إجراء" />`,
})
class HostWithAlertComponent {}

@Component({
  imports: [StatCard],
  template: `<app-stat-card
    icon="heart-feather"
    label="المفضلة"
    value="73 مستخدم"
    valueDirection="rtl"
    caption="آخر 30 يوماً"
  />`,
})
class HostWithCaptionComponent {}

describe('StatCard', () => {
  it('renders the label and value', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('إجمالي التقييمات');
    expect(text).toContain('3,000');
  });

  it('leaves out the delta chip when there is no delta', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-role="delta"]')).toBeNull();
  });

  it('shows the delta as a chip with a rise arrow', () => {
    const fixture = TestBed.createComponent(HostWithDeltaComponent);
    fixture.detectChanges();

    const chip: HTMLElement = fixture.nativeElement.querySelector('[data-role="delta"]');
    expect(chip.textContent).toContain('320 جديد');
    expect(chip.querySelector('app-icon')).toBeTruthy();
  });

  it('draws a fall in red with the arrow pointing down', () => {
    const fixture = TestBed.createComponent(StatCard);
    fixture.componentRef.setInput('label', 'مشاهدات متجرك');
    fixture.componentRef.setInput('value', 5);
    fixture.componentRef.setInput('delta', '%60-');
    fixture.componentRef.setInput('deltaTone', 'fall');
    fixture.detectChanges();

    const chip: HTMLElement = fixture.nativeElement.querySelector('[data-role="delta"]');
    expect(chip.className).toContain('text-closed');
    expect(chip.querySelector('app-icon')?.className).toContain('rotate-180');
  });

  it('shows an alert as a red chip with a flag, and no alert chip otherwise', () => {
    const plain = TestBed.createComponent(HostComponent);
    plain.detectChanges();
    const alerted = TestBed.createComponent(HostWithAlertComponent);
    alerted.detectChanges();

    expect(plain.nativeElement.querySelector('[data-role="alert"]')).toBeNull();
    const chip: HTMLElement = alerted.nativeElement.querySelector('[data-role="alert"]');
    expect(chip.textContent?.trim()).toBe('تتطلب إجراء');
    expect(chip.classList).toContain('text-status-error');
    expect(chip.querySelector('app-icon')).toBeTruthy();
  });

  it('keeps the value left-to-right, so "340+" is not flipped to "+340"', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const value: HTMLElement = fixture.nativeElement.querySelector('[data-role="value"]');
    expect(value.getAttribute('dir')).toBe('ltr');
  });
});

describe('StatCard badge', () => {
  function renderBadge(tone: 'success' | 'warning' | 'error') {
    const fixture = TestBed.createComponent(StatCard);
    fixture.componentRef.setInput('icon', 'package');
    fixture.componentRef.setInput('label', 'المشتركون النشطون');
    fixture.componentRef.setInput('value', '1200');
    fixture.componentRef.setInput('badge', '90% من الإجمالي');
    fixture.componentRef.setInput('badgeTone', tone);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('[data-role="badge"]') as HTMLElement;
  }

  it('shows the badge as a plain chip, with no icon beside the words', () => {
    const chip = renderBadge('success');

    expect(chip.textContent?.trim()).toBe('90% من الإجمالي');
    expect(chip.querySelector('app-icon')).toBeNull();
  });

  it('tints the chip by tone', () => {
    expect(renderBadge('success').className).toContain('text-status-success');
    expect(renderBadge('warning').className).toContain('text-accent');
    expect(renderBadge('error').className).toContain('text-closed');
  });

  it('leaves the chip out when there is no badge', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-role="badge"]')).toBeNull();
  });
});

describe('StatCard while loading', () => {
  it('draws placeholders instead of the label and value', () => {
    const fixture = TestBed.createComponent(HostLoadingComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-skeleton').length).toBeGreaterThan(0);
    expect(fixture.nativeElement.textContent).not.toContain('إجمالي المستخدمين');
  });
});

describe('StatCard dot', () => {
  function renderDot(tone: 'primary' | 'warning' | 'error' | 'success') {
    const fixture = TestBed.createComponent(StatCard);
    fixture.componentRef.setInput('label', 'قيد المراجعة');
    fixture.componentRef.setInput('value', '10');
    fixture.componentRef.setInput('dotTone', tone);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('draws a 16px dot in place of the icon tile', () => {
    const element = renderDot('warning');

    const dot = element.querySelector('[data-role="dot"]') as HTMLElement;
    expect(dot.classList).toContain('size-4');
    expect(element.querySelector('app-icon')).toBeNull();
  });

  it('tints the dot by tone', () => {
    const dotOf = (tone: 'primary' | 'warning' | 'error' | 'success') =>
      renderDot(tone).querySelector('[data-role="dot"]')?.classList;

    expect(dotOf('primary')).toContain('bg-primary');
    expect(dotOf('warning')).toContain('bg-accent');
    expect(dotOf('error')).toContain('bg-closed');
    expect(dotOf('success')).toContain('bg-status-success');
  });

  it('keeps the icon tile when there is no dot', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-role="dot"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-icon')).toBeTruthy();
  });

  it('adds the caption as a third line and grows to the 100px card the merchant frame draws', () => {
    const fixture = TestBed.createComponent(HostWithCaptionComponent);
    fixture.detectChanges();

    const caption: HTMLElement = fixture.nativeElement.querySelector('[data-role="caption"]');
    expect(caption.textContent!.trim()).toBe('آخر 30 يوماً');
    expect(caption.classList).toContain('text-[10px]/[15px]');
    expect(fixture.nativeElement.firstElementChild.firstElementChild.classList).toContain(
      'h-[100px]',
    );
  });

  it('keeps the 82px card and no caption line by default', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-role="caption"]')).toBeNull();
    expect(fixture.nativeElement.firstElementChild.firstElementChild.classList).toContain(
      'h-[82px]',
    );
  });

  it('lets a worded value read right to left, so "73 مستخدم" keeps the number on the right', () => {
    const fixture = TestBed.createComponent(HostWithCaptionComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-role="value"]').getAttribute('dir')).toBe(
      'rtl',
    );
  });

  it('isolates the delta label, so a sign-only "%14+" keeps the order the design reads', () => {
    const fixture = TestBed.createComponent(HostWithDeltaComponent);
    fixture.detectChanges();

    const label: HTMLElement = fixture.nativeElement.querySelector('[data-role="delta"] bdi');
    expect(label.textContent!.trim()).toBe('320 جديد');
  });
});

@Component({
  imports: [StatCard],
  template: `<app-stat-card
    icon="games"
    label="إجمالي الألعاب"
    value="20"
    note="منذ انطلاق التطبيق"
  />`,
})
class HostWithNoteComponent {}

describe('StatCard note', () => {
  it('writes the note on the value line, after the value', () => {
    const fixture = TestBed.createComponent(HostWithNoteComponent);
    fixture.detectChanges();
    const note: HTMLElement = fixture.nativeElement.querySelector('[data-role="note"]');
    expect(note.textContent?.trim()).toBe('منذ انطلاق التطبيق');
    expect(note.previousElementSibling?.getAttribute('data-role')).toBe('value');
  });
});
