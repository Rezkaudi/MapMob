import { PieCircle } from './pie-circle';
import { PieLabel } from './pie-label';

/** Close to how wide and tall a letter of the 13px names is. */
const LETTER_WIDTH = 6.5;
const LABEL_HEIGHT = 16;
const OUTER_RADIUS_RATIO = 0.8;
const INNER_RADIUS_RATIO = 0.3;

export interface PieLabelCandidate {
  readonly name: string;
  readonly share: number;
  readonly labelX: number;
  readonly labelY: number;
}

function isTouching(first: PieLabel, second: PieLabel): boolean {
  const neededWidth = ((first.name.length + second.name.length) / 2) * LETTER_WIDTH;
  return Math.abs(first.x - second.x) < neededWidth && Math.abs(first.y - second.y) < LABEL_HEIGHT;
}

function listSpots(candidate: PieLabelCandidate, circle: PieCircle): readonly PieLabel[] {
  return [circle.labelRadiusRatio, OUTER_RADIUS_RATIO, INNER_RADIUS_RATIO].map((ratio) => {
    const scale = ratio / circle.labelRadiusRatio;
    return {
      name: candidate.name,
      x: circle.centerX + (candidate.labelX - circle.centerX) * scale,
      y: circle.centerY + (candidate.labelY - circle.centerY) * scale,
    };
  });
}

/** Bigger slices choose first; a name with no free spot stays in the tooltip only. */
export function placePieLabels(
  candidates: readonly PieLabelCandidate[],
  circle: PieCircle,
): readonly PieLabel[] {
  const labels = new Map<PieLabelCandidate, PieLabel>();
  for (const candidate of [...candidates].sort((first, second) => second.share - first.share)) {
    const placed = [...labels.values()];
    const freeSpot = listSpots(candidate, circle).find(
      (spot) => !placed.some((label) => isTouching(label, spot)),
    );
    if (freeSpot) {
      labels.set(candidate, freeSpot);
    }
  }
  return candidates.flatMap((candidate) => labels.get(candidate) ?? []);
}
