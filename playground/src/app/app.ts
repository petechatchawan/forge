import { Component, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ButtonComponent } from '../components/ui/button/button.blueprint';

type ThemeMode = 'light' | 'dark';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('playground');
  clickCount = signal(0);
  protected readonly theme = signal<ThemeMode>('light');

  private readonly document = inject(DOCUMENT);
  private readonly themeKey = 'forge-theme';

  constructor() {
    this.theme.set(this.resolveInitialTheme());

    effect(() => {
      this.applyTheme(this.theme());
    });
  }

  private resolveInitialTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'light';

    const saved = window.localStorage.getItem(this.themeKey);
    if (saved === 'light' || saved === 'dark') return saved;

    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  private applyTheme(mode: ThemeMode): void {
    const el = this.document.documentElement;

    // HeroUI-compatible theme switching uses `data-theme` (plus optional `.dark/.light` class).
    el.dataset['theme'] = mode;
    el.classList.toggle('dark', mode === 'dark');
    el.classList.toggle('light', mode === 'light');
  }

  toggleTheme(): void {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(this.themeKey, next);
    }
  }

  onPress(event: MouseEvent): void {
    this.clickCount.update(c => c + 1);
    console.log('[Forge] Button pressed:', event);
  }
}
