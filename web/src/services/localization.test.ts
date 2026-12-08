import { getDefaultLocale } from './localization';

describe('getDefaultLocale', () => {
  it('uses German on German hosts', () => {
    expect(getDefaultLocale('de.dev.proaten.nl')).toBe('de');
    expect(getDefaultLocale('de.dev.praoten.nl')).toBe('de');
    expect(getDefaultLocale('proaten.de')).toBe('de');
    expect(getDefaultLocale('www.proaten.de')).toBe('de');
  });

  it('uses Dutch everywhere else', () => {
    for (const host of [
      'praoten.nl',
      'proaten.nl',
      'www.praoten.nl',
      'dev.praoten.nl',
      'dev.proaten.nl',
      'localhost',
      'demo.dev.praoten.nl',
    ]) {
      expect(getDefaultLocale(host)).toBe('nl');
    }
  });
});
