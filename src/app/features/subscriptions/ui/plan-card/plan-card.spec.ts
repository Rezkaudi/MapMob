import { TestBed } from '@angular/core/testing';
import { PackagePlan } from '../../models/package-plan';
import { PlanCard } from './plan-card';

function plan(patch: Partial<PackagePlan> = {}): PackagePlan {
  return {
    id: 'basic',
    slug: 'basic-plan',
    name: 'أساسية',
    tier: 'basic',
    tagline: 'الباقة المثلى للمتاجر المتوسطة لزيادة الانتشار والوصول للزبائن المحليين.',
    badge: 'الأكثر مبيعاً',
    monthlyPrice: 20,
    yearlyPrice: 192,
    currency: 'USD',
    subscriberCount: 620,
    limits: {
      adsPerMonth: 10,
      activeOffers: 20,
      galleryImages: 30,
      videos: 5,
      activeStories: 2,
      products: null,
    },
    features: ['كل مزايا الباقة المجانية', 'أولوية متقدمة في نتائج البحث والتصفية'],
    isActive: true,
    ...patch,
  };
}

function render(patch: Partial<PackagePlan> = {}) {
  const fixture = TestBed.createComponent(PlanCard);
  fixture.componentRef.setInput('plan', plan(patch));
  fixture.detectChanges();
  return fixture;
}

function textOf(fixture: ReturnType<typeof render>, selector: string): string {
  return fixture.nativeElement.querySelector(selector)?.textContent?.trim() ?? '';
}

describe('PlanCard', () => {
  it('lifts the featured card out of the row, as the design pops it forward', () => {
    expect(render({ tier: 'featured' }).nativeElement.classList).toContain('-mt-[11px]');
    expect(render().nativeElement.classList).not.toContain('-mt-[11px]');
  });

  it('prices by the year when the yearly cycle is picked', () => {
    const fixture = TestBed.createComponent(PlanCard);
    fixture.componentRef.setInput('plan', plan());
    fixture.componentRef.setInput('cycle', 'yearly');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('192');
    expect(fixture.nativeElement.textContent).toContain('/ سنوياً');
  });

  it('names the package and shows its badge', () => {
    const fixture = render();

    expect(textOf(fixture, '[data-role="name"]')).toBe('أساسية');
    expect(textOf(fixture, '[data-role="badge"]')).toBe('الأكثر مبيعاً');
  });

  it('leaves the badge out when the package has none', () => {
    expect(render({ badge: null }).nativeElement.querySelector('[data-role="badge"]')).toBeFalsy();
  });

  it('prices the package with its currency and period', () => {
    const fixture = render();

    expect(textOf(fixture, '[data-role="amount"]')).toBe('20');
    expect(textOf(fixture, '[data-role="currency"]')).toBe('$');
    expect(textOf(fixture, '[data-role="period"]')).toBe('/ شهرياً');
  });

  it('writes a free package as "مجاناً" with no currency', () => {
    const fixture = render({ tier: 'free', monthlyPrice: 0 });

    expect(textOf(fixture, '[data-role="amount"]')).toBe('مجاناً');
    expect(fixture.nativeElement.querySelector('[data-role="currency"]')).toBeFalsy();
  });

  it('lists the usage limits, without the stories cap', () => {
    const rows = render().nativeElement.querySelectorAll('[data-role="limit-row"]');

    expect(rows).toHaveLength(3);
    expect(render().nativeElement.textContent).not.toContain('القصص النشطة');
    expect(rows[0].textContent).toContain('عدد الإعلانات:');
    expect(rows[0].textContent).toContain('10 إعلانات شهرياً');
  });

  it('lists every feature of the package', () => {
    const items = render().nativeElement.querySelectorAll('[data-role="feature"]');

    expect(items).toHaveLength(2);
    expect(items[0].textContent).toContain('كل مزايا الباقة المجانية');
  });

  it('asks to edit the package from the bottom button', () => {
    const fixture = render();
    let edited: PackagePlan | null = null;
    fixture.componentInstance.edit.subscribe((value: PackagePlan) => (edited = value));

    fixture.nativeElement.querySelector('[data-role="edit"]').click();

    expect(edited).not.toBeNull();
  });

  it('paints the featured tier on the blue gradient', () => {
    const card = render({ tier: 'featured' }).nativeElement.querySelector('article');

    expect(card.className).toContain('bg-linear-to-b');
  });
});
