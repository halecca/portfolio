import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { headline, nav, project, site } from './content/site';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the headline and the contact email', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain(headline.lead);
    expect(el.querySelector('.contact-mail')?.getAttribute('href')).toBe(`mailto:${site.email}`);
  });

  it('keeps Touristely and the location out of the hero', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const hero = (fixture.nativeElement as HTMLElement).querySelector('.hero') as HTMLElement;
    const text = hero.textContent ?? '';

    expect(text.toLowerCase()).not.toContain('touristely');
    expect(text).not.toMatch(/Yepes|Toledo|Madrid/);
    expect(hero.querySelectorAll('.hero-tech svg').length).toBeGreaterThan(5);
  });

  it('points every nav link at a section that exists', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    for (const item of nav) {
      expect(el.querySelector(`#${item.id}`), `missing section #${item.id}`).not.toBeNull();
    }
  });

  it('links the project to the live site', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const hrefs = [...el.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(project.url);
  });

  it('switches theme and records it on the document', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector('.theme-toggle') as HTMLButtonElement;
    const before = document.documentElement.dataset['theme'];

    toggle.click();
    await fixture.whenStable();

    expect(document.documentElement.dataset['theme']).not.toBe(before);
    expect(toggle.getAttribute('aria-pressed')).toBe(String(document.documentElement.dataset['theme'] === 'light'));
  });

  it('opens and closes the mobile menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector('.menu-toggle') as HTMLButtonElement;

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    (el.querySelector('.mobile-nav a') as HTMLAnchorElement).click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});
