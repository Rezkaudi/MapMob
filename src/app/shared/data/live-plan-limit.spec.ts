import { toPlanLimit } from './live-plan-limit';

describe('toPlanLimit', () => {
  it('keeps a real cap', () => {
    expect(toPlanLimit(5)).toBe(5);
    expect(toPlanLimit(0)).toBe(0);
  });

  it('reads the server 9999, or no value, as no cap', () => {
    expect(toPlanLimit(9999)).toBeNull();
    expect(toPlanLimit(null)).toBeNull();
    expect(toPlanLimit(undefined)).toBeNull();
  });
});
