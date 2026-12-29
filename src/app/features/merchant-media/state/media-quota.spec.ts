import {
  buildMediaItem,
  buildMediaLibrary,
  buildMediaVideo,
} from '../testing/merchant-media-fixture';
import { describeMediaDialogNotice, describeMediaLimit, describeMediaUsage } from './media-quota';

const LIBRARY = buildMediaLibrary({
  imageLimit: 10,
  videoLimit: 1,
  items: [buildMediaItem({ id: '1' })],
});
const SHARED_CAP = { ...LIBRARY, imageLimit: null, videoLimit: null, totalLimit: 5 };

describe('describeMediaUsage', () => {
  it('counts pictures and videos apart, each against its own cap', () => {
    const [images, videos] = describeMediaUsage(LIBRARY);

    expect(images.title).toBe('الصور المستخدمة');
    expect(images.quota).toEqual(
      expect.objectContaining({
        usedCount: 1,
        limitText: '/ 10 صور',
        remainingChipText: 'متبقي لك 9 صور',
      }),
    );
    expect(videos.title).toBe('الفيديوهات المستخدمة');
    expect(videos.quota).toEqual(
      expect.objectContaining({
        usedCount: 0,
        limitText: '/ فيديو واحد',
        remainingChipText: 'متبقي لك فيديو واحد',
      }),
    );
  });

  it('keeps the picture cap when only videos have none', () => {
    const [images, videos] = describeMediaUsage({ ...LIBRARY, videoLimit: null });

    expect(images.quota.limitText).toBe('/ 10 صور');
    expect(videos.quota.notice).toBe('باقتك الحالية لا تحدّ عدد الفيديوهات.');
  });

  it('counts everything together when the plan has one shared cap', () => {
    const items = [...LIBRARY.items, buildMediaVideo()];

    const usage = describeMediaUsage({ ...SHARED_CAP, items });

    expect(usage.map(({ title }) => title)).toEqual(['الوسائط المستخدمة']);
    expect(usage[0].quota.usedCount).toBe(2);
    expect(usage[0].quota.limitText).toBe('/ 5 وسائط مستخدمة');
  });
});

describe('describeMediaLimit', () => {
  it('writes the shared cap under the count tiles', () => {
    expect(describeMediaLimit(5)).toBe('الحد المسموح 5 وسائط');
  });
});

describe('describeMediaDialogNotice', () => {
  it('says how many of each kind are left', () => {
    expect(describeMediaDialogNotice(LIBRARY)).toBe(
      'متبقي لديك 9 صور وفيديو واحد ضمن الباقة المجانية',
    );
  });

  it('names the kind that has no cap', () => {
    expect(describeMediaDialogNotice({ ...LIBRARY, videoLimit: null })).toBe(
      'متبقي لديك 9 صور وفيديوهات بلا حد ضمن الباقة المجانية',
    );
  });

  it('counts the shared cap together', () => {
    expect(describeMediaDialogNotice(SHARED_CAP)).toBe(
      'متبقي لديك 4 وسائط ضمن الباقة المجانية (الحد المسموح 5 وسائط)',
    );
  });

  it('says there is no cap when neither kind has one', () => {
    expect(describeMediaDialogNotice({ ...LIBRARY, imageLimit: null, videoLimit: null })).toBe(
      'باقتك الحالية لا تحدّ عدد الصور والفيديوهات.',
    );
  });
});
