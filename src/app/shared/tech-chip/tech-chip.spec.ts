import { TestBed } from '@angular/core/testing';
import { TechChip } from './tech-chip';

describe('TechChip', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TechChip] }).compileComponents();
  });

  it('renders the brand mark when the icon exists', async () => {
    const fixture = TestBed.createComponent(TechChip);
    fixture.componentRef.setInput('name', 'Angular 22');
    fixture.componentRef.setInput('icon', 'angular');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('svg path')?.getAttribute('d')).toBeTruthy();
    expect(el.querySelector('svg')?.getAttribute('aria-label')).toBe('Angular');
    expect(el.querySelector('.mono')).toBeNull();
    expect(el.querySelector('.label')?.textContent).toBe('Angular 22');
  });

  it('falls back to a monogram when there is no mark', async () => {
    const fixture = TestBed.createComponent(TechChip);
    fixture.componentRef.setInput('name', 'Playwright');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('svg')).toBeNull();
    expect(el.querySelector('.mono')?.textContent).toBe('P');
    expect(el.querySelector('.label')?.textContent).toBe('Playwright');
  });

  it('ignores an icon key it does not know', async () => {
    const fixture = TestBed.createComponent(TechChip);
    fixture.componentRef.setInput('name', 'Inventada');
    fixture.componentRef.setInput('icon', 'no-existe');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('svg')).toBeNull();
    expect(el.querySelector('.mono')?.textContent).toBe('I');
  });
});
