import { toReportsPointPeriod } from './reports-point-period';

describe('toReportsPointPeriod', () => {
  it('reads the day, week and month tabs as one point per day', () => {
    expect(toReportsPointPeriod('daily')).toBe('daily');
    expect(toReportsPointPeriod('weekly')).toBe('daily');
    expect(toReportsPointPeriod('monthly')).toBe('daily');
  });

  it('reads the year tab as one point per month', () => {
    expect(toReportsPointPeriod('yearly')).toBe('monthly');
  });
});
