import { h } from './core.js';

/** Shared bits for the team and testimonial cards. */

const SVG = 'http://www.w3.org/2000/svg';

export function svgUse(id, cls = 'i') {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG, 'use');
  use.setAttribute('href', `#${id}`);
  svg.append(use);
  return svg;
}

const KNOWN_FLAGS = new Set(['BD', 'IN', 'US', 'AU']);

/** Small country flag (BD, IN, US, AU), or the country code in a pill. */
export function flag(code) {
  if (!code) return null;
  if (KNOWN_FLAGS.has(code)) return svgUse(`flag-${code}`, 'flag');
  return h('span', { class: 'flag flag-code' }, code);
}

export function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '·';
}

const TINTS = {
  BD: ['#dbe9e2', '#2f6f57'],
  IN: ['#f3e2cf', '#a35a17'],
  US: ['#dde3f2', '#33478a'],
  AU: ['#e1e6f0', '#2c3f6b'],
};

/**
 * Neutral illustrated portrait for profiles without a photo: a simple
 * head-and-shoulders shape on a soft tint. Clearly an illustration, never
 * a real person's face.
 */
export function placeholderPortrait(country) {
  const [bg, fg] = TINTS[country] || ['#e8dfcd', '#5d6477'];
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 160 200');
  svg.setAttribute('class', 'portrait-art');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<rect width="160" height="200" fill="${bg}"/>
    <circle cx="80" cy="78" r="34" fill="${fg}" opacity=".28"/>
    <path d="M18 200c4-40 30-64 62-64s58 24 62 64z" fill="${fg}" opacity=".28"/>`;
  return svg;
}

/** Avatar for testimonials: photo if given, otherwise initials. */
export function avatar(name, photo, cls = 'avatar-sm') {
  if (photo) return h('img', { class: cls, src: photo, alt: '', width: 44, height: 44, loading: 'lazy', referrerpolicy: 'no-referrer' });
  return h('span', { class: `${cls} is-initials`, 'aria-hidden': 'true' }, initials(name));
}
