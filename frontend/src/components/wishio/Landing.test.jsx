import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageProvider } from '../../i18n/LanguageContext';
import Landing from './Landing';
let container, root;
beforeEach(() => {
  window.localStorage.clear();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div'); document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<LanguageProvider><Landing /></LanguageProvider>));
});
afterEach(() => { act(() => root.unmount()); container.remove(); });
test('feature tabs select content and support keyboard navigation', () => {
  const tabs = container.querySelectorAll('[role="tab"]');
  act(() => tabs[1].click());
  expect(tabs[1].getAttribute('aria-selected')).toBe('true');
  expect(container.querySelector('[role="tabpanel"]').textContent).toContain('Good gift ideas');
  act(() => tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true })));
  expect(document.activeElement).toBe(tabs[4]);
  expect(tabs[4].getAttribute('aria-selected')).toBe('true');
  expect(container.querySelector('[role="tabpanel"] img').getAttribute('src')).toContain('celebrate.webp');
});
test('language selection updates content and artwork together', () => {
  const select = container.querySelector('select');
  act(() => { select.value = 'es'; select.dispatchEvent(new Event('change', { bubbles: true })); });
  expect(container.querySelector('h1').textContent).toContain('Recuerda la fecha');
  expect(container.querySelector('.poster-front').getAttribute('src')).toContain('/es/');
  expect(document.documentElement.lang).toBe('es');
  expect(window.localStorage.getItem('wishio-language')).toBe('es');
  act(() => container.querySelectorAll('[role="tab"]')[4].click());
  expect(container.querySelector('[role="tabpanel"] img').getAttribute('src')).toBe('/screenshots/current/es/celebrate.webp');
  expect(container.querySelector('.poster-gallery figure:last-child img').getAttribute('src')).toBe('/screenshots/current/es/celebrate.webp');
  act(() => { select.value = 'en'; select.dispatchEvent(new Event('change', { bubbles: true })); });
  expect(container.querySelector('[role="tabpanel"] img').getAttribute('src')).toBe('/screenshots/current/en/celebrate.webp');
});
test('mobile navigation closes on selection and store and legal links remain available', () => {
  const toggle = container.querySelector('.menu-toggle');
  act(() => toggle.click());
  expect(toggle.getAttribute('aria-expanded')).toBe('true');
  act(() => container.querySelector('#mobile-navigation a').click());
  expect(container.querySelector('#mobile-navigation')).toBeNull();
  container.querySelectorAll('.store-link').forEach(link => {
    expect(link.href).toContain('id6757369255'); expect(link.rel).toContain('noopener');
  });
  expect(container.querySelector('a[href="/privacy"]')).not.toBeNull();
  expect(container.querySelector('a[href="/terms-and-conditions"]')).not.toBeNull();
});
test('every landing language has complete copy and its own artwork', () => {
  const { landingCopy, LANDING_LANGUAGES } = require('../../i18n/landingCopy');
  expect(LANDING_LANGUAGES).toEqual(['en', 'es', 'pt', 'fr', 'de', 'it', 'ja', 'ko', 'zh', 'ar', 'hi']);
  const keys = Object.keys(landingCopy.en).sort();
  LANDING_LANGUAGES.forEach(code => {
    expect(Object.keys(landingCopy[code]).sort()).toEqual(keys);
    expect(landingCopy[code].panels.map(p => p.image)).toEqual(landingCopy.en.panels.map(p => p.image));
  });
  const select = container.querySelector('select');
  expect([...select.options].map(o => o.value)).toEqual(LANDING_LANGUAGES);
  act(() => { select.value = 'ar'; select.dispatchEvent(new Event('change', { bubbles: true })); });
  expect(container.querySelector('.poster-front').getAttribute('src')).toBe('/screenshots/current/ar/reminders.webp');
  expect(document.documentElement.dir).toBe('rtl');
});
