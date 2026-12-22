import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatButton, RouterLink, MatIcon],
  selector: 'app-back-button',
  styles: `
  :host{
    display: block;
  }
  
  `,
  template: ` 
  <button matButton="text" [routerLink]="navigateTo() ?? null" class="-ms-2 flex items-center gap-1">
  <mat-icon>arrow_back</mat-icon> 
      <ng-content />
  </button>
  `,
})
export class BackButton {

  navigateTo = input<string>();
}
