import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('cicero_portfolio');
  protected readonly currentYear = new Date().getFullYear();
  protected readonly isMenuOpen = signal(false);

  protected toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  protected closeMenu() {
    this.isMenuOpen.set(false);
  }
}
