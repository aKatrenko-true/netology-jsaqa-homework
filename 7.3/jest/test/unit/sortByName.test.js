const { sortByName } = require('../../app');

describe('sortByName', () => {
  test('sorts strings in ascending alphabetical order', () => {
    const input = ['Яблоко', 'арбуз', 'Банан'];
    expect(sortByName(input)).toEqual(['арбуз', 'Банан', 'Яблоко']);
  });

  test('returns the original array', () => {
    const input = ['b', 'a'];
    const result = sortByName(input);
    expect(result).toBe(input);
  });

  test('returns zero from comparator for equal strings ignoring case', () => {
    const input = ['apple', 'Apple'];
    expect(sortByName(input)).toEqual(['apple', 'Apple']);
  });

  test('supports an empty array', () => {
    expect(sortByName([])).toEqual([]);
  });

  test('supports an array with one item', () => {
    expect(sortByName(['only'])).toEqual(['only']);
  });
});
