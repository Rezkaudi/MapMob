import { TestBed } from '@angular/core/testing';
import { PlaceContact } from '../../../models/place-contact';
import { PlaceSocialAccount } from '../../../models/place-social-account';
import { PlaceContactCard } from './place-contact-card';

const CONTACT: PlaceContact = {
  phone: '+966 50 123 4567',
  extraPhone: '',
  website: '',
  whatsapp: '+966 50 123 4567',
  facebook: '',
  instagram: '',
  telegram: '',
};

const SOCIAL_ACCOUNTS: readonly PlaceSocialAccount[] = [
  {
    platformKey: 'facebook',
    links: [{ type: 'page', url: 'https://facebook.com/alhayatpharmacy' }],
  },
  { platformKey: 'telegram', links: [{ type: 'page', url: 'https://t.me/alhayatpharmacy' }] },
];

function render(contact = CONTACT, socialAccounts = SOCIAL_ACCOUNTS) {
  const fixture = TestBed.createComponent(PlaceContactCard);
  fixture.componentRef.setInput('contact', contact);
  fixture.componentRef.setInput('socialAccounts', socialAccounts);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('PlaceContactCard', () => {
  it('lists the phone, WhatsApp and every social link', () => {
    const links: HTMLAnchorElement[] = Array.from(render().querySelectorAll('a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'tel:+966 50 123 4567',
      'https://wa.me/966501234567',
      'https://facebook.com/alhayatpharmacy',
      'https://t.me/alhayatpharmacy',
    ]);
  });

  it('is headed "معلومات التواصل" and draws every channel on a blue circle', () => {
    const element = render();

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('معلومات التواصل');
    const circles = Array.from(element.querySelectorAll('[data-role="channel-icon"]'));
    expect(circles).toHaveLength(4);
    expect(circles.every((circle) => circle.classList.contains('bg-primary'))).toBe(true);
  });

  it('says so when the place has no way to be reached', () => {
    const empty = { ...CONTACT, phone: '', whatsapp: '' };

    expect(render(empty, []).textContent).toContain('لا توجد وسائل تواصل');
  });
});
