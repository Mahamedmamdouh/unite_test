
/*
describe.skip('formatPrice function', () => {
  it('should returns formatted number with default currency and 2 decimals', () => { });
  it('should returns formatted number with custom currency symbol and decimals', () => {});
  it('should returns empty string for invalid input', () => {});
})
describe.skip('HeroesFromAPI component', () => {
  it('should renders "No heroes available" when API returns empty list',()=>{});
  it('should renders heroes fetched from API', () => {});
});
*/

import { formatPrice } from './HeroesFromAPI';

describe('formatPrice function', () => {
  it('should return formatted number with default currency and 2 decimals', () => {
    const result = formatPrice(1234.5);
    expect(result).toBe('$1,234.50');
  });

  it('should return formatted number with custom currency symbol and decimals', () => {
    const result = formatPrice(9876.54321, '€', 1);
    expect(result).toBe('€9,876.5');
  });

  it('should return empty string for invalid input', () => {
    expect(formatPrice('abc')).toBe('');
    expect(formatPrice(NaN)).toBe('');
    expect(formatPrice(undefined)).toBe('');
    expect(formatPrice(null)).toBe('');
  });
});
