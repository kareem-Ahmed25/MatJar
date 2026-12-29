import { Component, computed, inject, input } from '@angular/core';
import { EcommerceStore } from '../../ecommerce-store';
import { BackButton } from '../../components/back-button/back-button';
import { ProductInfo } from './product-info/product-info';
import { ViewReviews } from '../view-product-details/view-reviews/view-reviews';
import { Router } from '@angular/router';

@Component({
  imports: [BackButton, ProductInfo, ViewReviews],
  selector: 'app-view-product-detail',
  styles: ``,
  template: `
    <div class="mj-page mx-auto max-w-[1200px] py-8 px-4">
      <app-back-button class="mb-6" [navigateTo]="backRoute()">Continue Shopping</app-back-button>
      @if (store.selectedProduct(); as product) {
        <div class="flex flex-col lg:flex-row gap-10 mb-10">
          <img
            [src]="product.imageUrl"
            class="w-full lg:w-[500px] aspect-square lg:aspect-auto lg:h-[550px] object-cover rounded-2xl border border-gray-200"
            [style.view-transition-name]="'product-image-' + product.id"
          />
          <div class="flex-1">
            <app-product-info [product]="product" />
          </div>
        </div>
          <app-view-reviews [product]="product" />

      }
    </div>
  `,
})
export default class ViewProductDetail {
  productId = input.required<string>();
  store = inject(EcommerceStore);
  router=inject(Router);
  constructor() {
    this.store.setProductId(this.productId);
    this.store.setProductSeoTags(this.store.selectedProduct);
  }
  backRoute = computed(() => `/products/${this.store.category()}`);
}
