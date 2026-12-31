import { Component, computed, inject, Inject, input, output } from '@angular/core';
import { Product } from '../../models/product';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../ecommerce-store';
import { RouterLink } from '@angular/router';
import { StarRating } from '../star-rating/star-rating';

@Component({
  imports: [MatAnchor, MatIcon, RouterLink, StarRating],
  selector: 'app-product-card',
  styles: ``,
  template: `
    <div
      class="mj-product-card relative bg-white cursor-pointer rounded-2xl border border-gray-200 overflow-hidden flex flex-col h-full transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        loading="lazy"
        [src]="product().imageUrl"
        class="w-full aspect-square object-cover"
        [routerLink]="['/product', product().id]"
        [style.view-transition-name]="'product-image-' + product().id"
      />

      <ng-content />

      <div class="p-5 flex flex-col flex-1" [routerLink]="['/product', product().id]">
        <h3 class="mj-product-name text-lg font-semibold text-gray-900 mb-2 leading-tight">
          {{ product().name }}
        </h3>
        <p class="text-sm text-gray-600 mb-4 flex-1 leading-relaxed line-clamp-2">
          {{ product().description }}
        </p>

        <app-star-rating class="mb-3" [rating]="product().rating">
          ({{ product().reviewCount }})
        </app-star-rating>

        
        <div class="text-sm font-medium mb-4" [class]="product().inStock ? 'text-green-700' : 'text-red-600'">
          {{ product().inStock ? 'In Stock' : 'Out of Stock' }}
        </div>

        <div class="mj-product-footer flex items-center justify-between gap-3 mt-auto pt-4 border-t border-gray-100">
          <span class="text-2xl font-bold text-gray-900 "> \${{ product().price }} </span>
          <button
            matButton="filled"
            class="flex items-center gap-2"
            (click)="$event.stopPropagation(); store.addToCart(product())"
          >
            <mat-icon>shopping_cart</mat-icon>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ProductCard {
  product = input.required<Product>();
  store = inject(EcommerceStore);
}
