import { Component, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderAction } from '../header-action/header-action';
import { LayoutService } from '../../services/layout.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MatToolbar, HeaderAction,RouterLink],
  selector: 'app-header',
  styles: ``,
  template: ` 
 
  <mat-toolbar class="w-full elevated py-2 mj-header">
  <div class="max-w-[1200px] mx-auto w-full flex items-center justify-between">
    <a routerLink="/" class="mj-logo" aria-label="MatJar home">
      <span class="mj-logo-mark" aria-hidden="true">M</span> Mat<span>Jar<span class="mj-logo-dot">.</span></span>
    </a>

    <app-header-action/>
  </div>
</mat-toolbar>`,
})
export class Header {
  layout = inject(LayoutService);
}
