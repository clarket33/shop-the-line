import { shiftSampleDates } from '../src/app/lib/shiftSampleDates';

const games = [
  { id: 'b', commence_time: '2024-09-26T00:15:00Z' },
  { id: 'a', commence_time: '2024-09-25T13:30:00Z' },
];

describe('shiftSampleDates', () => {
  const now = new Date('2026-11-29T12:00:00Z');

  test('moves the earliest game to the lead time after now', () => {
    const shifted = shiftSampleDates(games, now, 60);
    expect(shifted.find((g) => g.id === 'a').commence_time).toBe('2026-11-29T13:00:00Z');
  });

  test('keeps the spacing and order between games', () => {
    const shifted = shiftSampleDates(games, now, 60);
    expect(shifted.map((g) => g.id)).toEqual(['b', 'a']);
    expect(shifted.find((g) => g.id === 'b').commence_time).toBe('2026-11-29T23:45:00Z');
  });

  test('every game ends up in the future', () => {
    const shifted = shiftSampleDates(games, now);
    shifted.forEach((g) => expect(new Date(g.commence_time) > now).toBe(true));
  });

  test('does not modify the input', () => {
    shiftSampleDates(games, now);
    expect(games[1].commence_time).toBe('2024-09-25T13:30:00Z');
  });

  test('handles empty input', () => {
    expect(shiftSampleDates([], now)).toEqual([]);
    expect(shiftSampleDates(undefined, now)).toEqual([]);
  });
});
