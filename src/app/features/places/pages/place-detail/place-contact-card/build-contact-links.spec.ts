import { PlaceContact } from '../../../models/place-contact';
import { buildContactLinks } from './build-contact-links';

const NO_CONTACT: PlaceContact = {
  phone: '',
  extraPhone: '',
  website: '',
  whatsapp: '',
  facebook: '',
  instagram: '',
  telegram: '',
};

describe('buildContactLinks', () => {
  it('leaves out every channel the place does not have', () => {
    const links = buildContactLinks({ ...NO_CONTACT, phone: '0935548460' }, []);

    expect(links).toEqual([{ icon: 'phone-feather', label: '0935548460', href: 'tel:0935548460' }]);
  });

  it('shows both phones, WhatsApp and the website', () => {
    const links = buildContactLinks(
      {
        ...NO_CONTACT,
        phone: '0931212356',
        extraPhone: '0931000000',
        whatsapp: '+963 22 55',
        website: 'https://store.com',
      },
      [],
    );

    expect(links.map(({ icon, href }) => [icon, href])).toEqual([
      ['phone-feather', 'tel:0931212356'],
      ['phone-feather', 'tel:0931000000'],
      ['whatsapp-fill', 'https://wa.me/9632255'],
      ['globe', 'https://store.com'],
    ]);
  });

  it('keeps a WhatsApp value that is already a link', () => {
    const links = buildContactLinks({ ...NO_CONTACT, whatsapp: 'https://wa.me/963999' }, []);

    expect(links[0].href).toBe('https://wa.me/963999');
  });

  it('shows every social link with the icon of its platform', () => {
    const links = buildContactLinks(NO_CONTACT, [
      { platformKey: 'telegram', links: [{ type: 'page', url: 'https://t.me/store' }] },
      {
        platformKey: 'instagram',
        links: [
          { type: 'page', url: 'https://instagram.com/store' },
          { type: 'story', url: 'https://instagram.com/stories/store' },
        ],
      },
      { platformKey: 'facebook', links: [{ type: 'page', url: 'https://facebook.com/store' }] },
      { platformKey: 'tiktok', links: [{ type: 'page', url: 'https://tiktok.com/@store' }] },
    ]);

    expect(links.map(({ icon, label }) => [icon, label])).toEqual([
      ['telegram-outline', 'https://t.me/store'],
      ['instagram-fill', 'https://instagram.com/store'],
      ['instagram-fill', 'https://instagram.com/stories/store'],
      ['facebook-feather', 'https://facebook.com/store'],
      ['link-chain', 'https://tiktok.com/@store'],
    ]);
  });

  it('shows WhatsApp once when it is both a contact field and a social link', () => {
    const links = buildContactLinks({ ...NO_CONTACT, whatsapp: '0935548460' }, [
      { platformKey: 'whatsapp', links: [{ type: 'page', url: 'https://wa.me/0935548460' }] },
    ]);

    expect(links.filter((link) => link.icon === 'whatsapp-fill')).toHaveLength(1);
  });
});
