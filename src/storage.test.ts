import { afterEach, describe, expect, it, vi } from 'vitest';
import { keys, readNotes, readPreferences, readProgress, save } from './storage';

function stored(value: string) {
  vi.stubGlobal('localStorage', { getItem: () => value });
}
afterEach(() => vi.unstubAllGlobals());

describe('untrusted and unavailable browser storage', () => {
  it('falls back safely from malformed JSON', () => {
    stored('{bad');
    expect(readPreferences()).toEqual({ theme: 'system', largeText: false, reduceMotion: false });
    expect(readProgress()).toEqual([]);
    expect(readNotes()).toBe('');
  });
  it('allows only known preference values', () => {
    stored(JSON.stringify({ theme: '<script>', largeText: 'true', reduceMotion: true }));
    expect(readPreferences()).toEqual({ theme: 'system', largeText: false, reduceMotion: true });
  });
  it('deduplicates valid completion IDs and removes unknown ones', () => {
    stored(JSON.stringify(['s', 's', 'l', 'unknown', 1]));
    expect(readProgress()).toEqual(['s', 'l']);
  });
  it('limits restored notes to 10,000 characters', () => {
    stored(JSON.stringify('x'.repeat(15000)));
    expect(readNotes()).toHaveLength(10000);
  });
  it('continues safely when storage access is blocked', () => {
    vi.stubGlobal('localStorage', {
      getItem() {
        throw new Error('Blocked');
      },
      setItem() {
        throw new Error('Blocked');
      },
    });
    expect(readProgress()).toEqual([]);
    expect(save(keys.notes, 'hello')).toBe(false);
  });
});
