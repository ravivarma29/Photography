import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="title">📸 PhotoApp</div>
      <nav class="nav">
        <a routerLink="">Gallery</a>
        <a routerLink="upload">Upload</a>
      </nav>
    </header>

    <main class="main">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .header {
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:12px 20px;
      background:#fff;
      box-shadow:0 1px 6px rgba(0,0,0,0.06);
    }
    .title { font-weight:700; font-size:1.2rem; }
    .nav a { margin-left:16px; text-decoration:none; color:#333; font-weight:500; }
    .main { padding:16px; }
  `]
})
export class AppComponent {}
