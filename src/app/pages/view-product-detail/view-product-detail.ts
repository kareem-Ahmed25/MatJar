import { Component, inject, input } from '@angular/core';
import { EcommerceStore } from '../../ecommerce-store';

@Component({
  imports: [],
  selector: 'app-view-product-detail',
  styles: ``,
  template: ` <p>{{store.selectedProduct()?.name}}</p> `,
})
export default class ViewProductDetail {
  productId=input.required<string>();
  store=inject(EcommerceStore);
  constructor(){
    this.store.setProductId(this.productId);
  }
}
