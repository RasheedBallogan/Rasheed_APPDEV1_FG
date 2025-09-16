import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart {
  cart = signal<any[]>([]);

  addToCart(product: any) {
    if (product.available) {
      this.cart.set([...this.cart(), product]);
    }
  }

  removeFromCart(id: number) {
    this.cart.set(this.cart().filter(p => p.id !== id));
  }
}
