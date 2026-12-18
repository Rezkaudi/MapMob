import { formatClockDuration } from './clock-duration';

describe('formatClockDuration', () => {
  it('writes seconds as minutes and seconds, two digits each', () => {
    expect(formatClockDuration(84)).toBe('01:24');
    expect(formatClockDuration(5)).toBe('00:05');
  });

  it('adds the hours for a video an hour long or more', () => {
    expect(formatClockDuration(3725)).toBe('1:02:05');
  });

  it('leaves an unknown or zero length empty', () => {
    expect(formatClockDuration(0)).toBe('');
    expect(formatClockDuration(null)).toBe('');
    expect(formatClockDuration(undefined)).toBe('');
  });
});
