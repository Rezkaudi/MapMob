import { DbDomain } from '../../models/db-domain';
import { ID, TIMESTAMPS, adminReference } from './db-columns';

export const CONTENT_DOMAIN: DbDomain = {
  id: 'db-content',
  name: 'Content and platform settings',
  description: 'The fixed pages the app shows, the FAQ, and platform-wide options.',
  layout: [['content_pages'], ['faq_questions', 'platform_settings']],
  tables: [
    {
      name: 'content_pages',
      description: 'One row per fixed page. Seed all five.',
      servedAs: '/content/pages',
      columns: [
        ID,
        {
          name: 'kind',
          type: "enum('about','terms','privacy','contact','provider-join')",
          key: 'uq',
        },
        { name: 'title', type: 'varchar(120)' },
        {
          name: 'title_en',
          type: 'varchar(120)',
          isNullable: true,
          note: 'English. Served as englishTitle.',
        },
        {
          name: 'body_html',
          type: 'mediumtext',
          isNullable: true,
          note: 'about.summary, legal body, contact.introduction.',
        },
        {
          name: 'body_html_en',
          type: 'mediumtext',
          isNullable: true,
          note: 'The same text in English: englishSummary, englishBody, englishIntroduction.',
        },
        { name: 'banner_path', type: 'varchar(255)', isNullable: true, note: 'About only.' },
        {
          name: 'fields',
          type: 'json',
          note: 'Page-only fields: about {phone,email,address,englishAddress}; contact {supportPhone, supportEmail, socialLinks[]}; provider-join {registrationFormUrl}.',
        },
        { name: 'status', type: "enum('published')" },
        adminReference('updated_by_admin_id', ''),
        ...TIMESTAMPS,
      ],
    },
    {
      name: 'faq_questions',
      description: 'The FAQ. The content page row of kind faq is built from this table.',
      servedAs: '/content/faq',
      columns: [
        ID,
        { name: 'question', type: 'varchar(200)' },
        {
          name: 'question_en',
          type: 'varchar(200)',
          isNullable: true,
          note: 'English. Served as englishQuestion.',
        },
        { name: 'answer_html', type: 'text' },
        {
          name: 'answer_html_en',
          type: 'text',
          isNullable: true,
          note: 'English. Served as englishAnswer.',
        },
        { name: 'sort_order', type: 'smallint unsigned' },
        ...TIMESTAMPS,
      ],
    },
    {
      name: 'platform_settings',
      description: 'Key-value store for the platform tab.',
      servedAs: '/settings/platform',
      columns: [
        {
          name: 'key',
          type: 'varchar(60)',
          key: 'pk',
          note: 'app_name, logo_path, support_email, support_phone, owner_application_url, distance_unit, ...',
        },
        { name: 'value', type: 'json' },
        { name: 'updated_at', type: 'timestamp', isNullable: true },
      ],
    },
  ],
};
