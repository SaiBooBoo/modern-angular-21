import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../products/product';

export interface CartItem{
  product : Product,
  quantity : number
}

@Injectable({
  providedIn: 'root',
})
export class CartService {

  private readonly cartItems = signal<CartItem[]>([]);

  readonly totalItems = computed(() => {
    return this.cartItems().reduce((total, item) => total + item.quantity, 0)
  })

  addToCart(product: Product) {
    console.log("Product added to cart:", product.name);
    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id)

      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }
}
