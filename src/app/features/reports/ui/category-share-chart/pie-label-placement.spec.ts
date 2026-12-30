import { PieCircle } from './pie-circle';
import { placePieLabels } from './pie-label-placement';

const CIRCLE: PieCircle = { centerX: 112, centerY: 112, radius: 112, labelRadiusRatio: 0.54 };

describe('placePieLabels', () => {
  it('keeps names that have room where the slice puts them', () => {
    const labels = placePieLabels(
      [
        { name: 'مطاعم', share: 50, labelX: 112, labelY: 172 },
        { name: 'كافيات', share: 50, labelX: 112, labelY: 52 },
      ],
      CIRCLE,
    );

    expect(labels).toEqual([
      { name: 'مطاعم', x: 112, y: 172 },
      { name: 'كافيات', x: 112, y: 52 },
    ]);
  });

  it('moves the name of the smaller slice when two names touch', () => {
    const labels = placePieLabels(
      [
        { name: 'مجوهرات', share: 7, labelX: 92, labelY: 55 },
        { name: 'أكلات شرقية', share: 14, labelX: 134, labelY: 56 },
      ],
      CIRCLE,
    );

    expect(labels[1]).toEqual({ name: 'أكلات شرقية', x: 134, y: 56 });
    expect(labels[0].y).toBeLessThan(45);
  });

  it('leaves out a name when no place is free for it', () => {
    const sameSpot = { labelX: 112, labelY: 112 };

    const labels = placePieLabels(
      [
        { name: 'صيدلية', share: 60, ...sameSpot },
        { name: 'متجر', share: 40, ...sameSpot },
      ],
      CIRCLE,
    );

    expect(labels.map((label) => label.name)).toEqual(['صيدلية']);
  });
});
