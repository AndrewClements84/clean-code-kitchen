import { lessons } from './lessons';
import type { LessonId } from './lessons';

export type Theme = 'system' | 'light' | 'dark';
export interface Preferences {
  theme: Theme;
  largeText: boolean;
  reduceMotion: boolean;
}
export const defaultPreferences: Preferences = {
  theme: 'system',
  largeText: false,
  reduceMotion: false,
};
export const keys = {
  preferences: 'cck.preferences.v1',
  progress: 'cck.progress.v1',
  notes: 'cck.notes.v1',
};

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}
export function readPreferences(): Preferences {
  const value = read(keys.preferences);
  if (!value || typeof value !== 'object') return defaultPreferences;
  const p = value as Record<string, unknown>;
  return {
    theme: p.theme === 'light' || p.theme === 'dark' ? p.theme : 'system',
    largeText: p.largeText === true,
    reduceMotion: p.reduceMotion === true,
  };
}
export function readProgress(): LessonId[] {
  const value = read(keys.progress);
  return Array.isArray(value)
    ? lessons.filter((lesson) => value.includes(lesson.id)).map((lesson) => lesson.id)
    : [];
}
export function readNotes(): string {
  const value = read(keys.notes);
  return typeof value === 'string' ? value.slice(0, 10000) : '';
}
export function save(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
