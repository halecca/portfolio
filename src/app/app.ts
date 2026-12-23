import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { about, facts, headline, nav, project, site, stack } from './content/site';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly site = site;
  protected readonly headline = headline;
  protected readonly facts = facts;
  protected readonly about = about;
  protected readonly stack = stack;
  protected readonly project = project;
  protected readonly nav = nav;
  protected readonly menuOpen = signal(false);
  protected readonly year = new Date().getFullYear();

  protected toggleMenu() {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu() {
    this.menuOpen.set(false);
  }
}
