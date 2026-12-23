import { afterNextRender, ChangeDetectionStrategy, Component, DOCUMENT, Inject, signal } from '@angular/core';
import { icons } from './content/icons';
import { TechChip } from './shared/tech-chip/tech-chip';
import { about, facts, headline, heroTech, nav, project, site, stack } from './content/site';

type Theme = 'dark' | 'light';
const THEME_KEY = 'theme';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [TechChip],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly site = site;
  protected readonly headline = headline;
  protected readonly facts = facts;
  protected readonly heroTech = heroTech;
  protected readonly about = about;
  protected readonly stack = stack;
  protected readonly icons = icons;
  protected readonly project = project;
  protected readonly nav = nav;
  protected readonly menuOpen = signal(false);
  protected readonly theme = signal<Theme>(this.readTheme());
  protected readonly year = new Date().getFullYear();

  constructor(@Inject(DOCUMENT) private readonly doc: Document) {
    this.applyTheme(this.theme());
    // A prerendered page also needs the stored theme applied on the client.
    afterNextRender(() => this.applyTheme(this.theme()));
  }

  protected toggleMenu() {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu() {
    this.menuOpen.set(false);
  }

  protected toggleTheme() {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // storage blocked: the theme still applies for this visit
    }
  }

  private applyTheme(theme: Theme) {
    this.doc.documentElement.dataset['theme'] = theme;
  }

  private readTheme(): Theme {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // storage blocked: fall back to the OS preference
    }
    return globalThis.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
}
