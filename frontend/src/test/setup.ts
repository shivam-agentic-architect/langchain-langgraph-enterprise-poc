import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Bulletproof mock for window.localStorage inside JSDOM/Node environment
const localStorageStore: Record<string, string> = {};
const localStorageMock = {
  getItem: vi.fn().mockImplementation((key: string): string | null => {
    return localStorageStore[key] ?? null;
  }),
  setItem: vi.fn().mockImplementation((key: string, value: string): void => {
    localStorageStore[key] = String(value);
  }),
  clear: vi.fn().mockImplementation((): void => {
    for (const key in localStorageStore) {
      delete localStorageStore[key];
    }
  }),
  removeItem: vi.fn().mockImplementation((key: string): void => {
    delete localStorageStore[key];
  }),
  length: 0,
  key: vi.fn().mockImplementation((index: number): string | null => {
    const keys = Object.keys(localStorageStore);
    return keys[index] ?? null;
  })
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true
});

// Mock window.matchMedia
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}
