import { TestBed } from '@angular/core/testing';
import { PackageBadge } from './package-badge';

describe('PackageBadge', () => {
  it('shows the plan name in the colour of its tone', () => {
    const fixture = TestBed.createComponent(PackageBadge);
    fixture.componentRef.setInput('plan', { slug: 'كاش', name: 'كاش', tone: 'basic' });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('كاش');
    expect(fixture.nativeElement.querySelector('span').className).toContain('bg-primary');
  });
});
