import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MatButton,MatIcon,RouterLink],
  selector: 'app-empty-wishlist',
  styles: ``,
  template: `
  <div class="flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-2xl border border-dashed border-gray-300">
  <!-- Heart Icon -->
  <div class="w-20 h-20 mb-8 rounded-full bg-red-50 flex items-center justify-center">
    <mat-icon class="!text-red-400 transform scale-150">favorite_border</mat-icon>
  </div>

  <!-- Message -->
  <h2 class="text-2xl font-bold text-gray-900 mb-3">Your wishlist is empty</h2>
  <p class="text-gray-600 mb-8">Save items you love for later!</p>

  <!-- Start Shopping Button -->
  <button matButton="filled" routerLink="/products/all" class="min-w-[200px] py-3">
    Start Shopping
  </button>
</div>
  `,
})
export class EmptyWishlist {}
