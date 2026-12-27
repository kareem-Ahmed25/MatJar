import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { ViewPanel } from '../../../directives/view-panel';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';

@Component({
  imports: [MatIcon, MatRadioGroup, MatRadioButton, ViewPanel],
  selector: 'app-payment-form',
  styles: ``,
  template: ` 
  <div appViewPanel>
  <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
    <mat-icon>payment</mat-icon>
    Payment Options
  </h2>
  <div>
    <mat-radio-group [value]="'stripe'">
      <mat-radio-button value="stripe" checked>
        <img src="stripe-logo.jpg" alt="Stripe" class="h-6" />
      </mat-radio-button>
    </mat-radio-group>
  </div>
</div>
  
  `,
})
export class PaymentForm {}
