import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavContainer, MatSidenavContent, MatSidenav } from '@angular/material/sidenav';
import { from } from 'rxjs';
import { MatNavList, MatListItem, MatListItemTitle, MatListItemIcon } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { EcommerceState, EcommerceStore } from '../../ecommerce-store';
import { MatIcon } from '@angular/material/icon';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { ToggleWishlistButton } from '../../components/toggle-wishlist-button/toggle-wishlist-button';
@Component({
  imports: [
    MatNavList,
    ProductCard,
    MatIcon,
    MatSidenavContainer,
    MatSidenavContent,
    MatSidenav,
    MatListItem,
    MatListItemTitle,
    MatListItemIcon,
    RouterLink,
    TitleCasePipe,
    ToggleWishlistButton,
    
  ],
  selector: 'app-products-grid',
  styles: ``,
  template: `
    <mat-sidenav-container class="mj-catalog">
      <mat-sidenav mode="side" opened="true">
        <div class="p-6 mj-sidebar">
          <div class="mj-sidebar-brand"><span class="mj-brand-icon"><mat-icon class="material-symbols-outlined">storefront</mat-icon></span><div><strong>Discover</strong><small>Find your next favorite</small></div></div>
          <h2 class="text-lg text-gray-900 mj-section-label">Categories</h2>

          <mat-nav-list>
            @for (cat of categories(); track cat) {
              <mat-list-item
                [activated]="cat === category()"
                class="my-2"
                [routerLink]="['/products', cat]"
              >
                <mat-icon matListItemIcon class="material-symbols-outlined mj-category-icon">{{ cat === 'all' ? 'grid_view' : 'local_mall' }}</mat-icon>
                <span
                  matListItemTitle
                  class="font-medium"
                  [class]="cat === category() ? '!text-white' : null"
                >
                  {{ cat | titlecase }}
                </span>
              </mat-list-item>
            }
          </mat-nav-list>
        </div>
      </mat-sidenav>

      <mat-sidenav-content class="bg-gray-50 p-4 md:p-8 h-full mj-catalog-content">
        <div class="mj-catalog-heading"><div><span class="mj-eyebrow">EXPLORE THE COLLECTION</span>
        <h1 class="text-3xl font-bold tracking-tight text-gray-900 mb-1">
          {{ category() | titlecase }}
        </h1>
        <p class="text-base text-gray-600 mb-6">
          {{ store.filteredProducts().length }} products found
        </p>
        </div><span class="mj-heading-icon"><mat-icon class="material-symbols-outlined">shopping_bag</mat-icon></span></div>
        <div class="responsive-grid">
          @for (product of store.filteredProducts(); track product.id) {
            <app-product-card [product]="product">
              <app-toggle-wishlist-button
                class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg "
                [product]="product"
                [style.view-transition-name]="'wishlist-button-' + product.id"
            
              />
            </app-product-card>
          }
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>

  `,
})
export default class ProductsGrid {
  category = input<string>('all');
  categoryName = input<string | undefined>('all');
search = input<string | undefined>('');
store = inject(EcommerceStore);

productsQueryParams = computed(() => ({
    category: this.categoryName() ?? 'all',
    searchTerm: this.search() ?? '',
}));



  categories = signal<string[]>(['all', 'electronics', 'fashion', 'home', 'sports', 'books']);

  constructor() {

    this.store.setCategory(this.category);
    this.store.setProductsListSeoTags(this.categoryName);
  }
}
