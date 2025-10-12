import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit() {
    this.cartService.getCart().subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  calculateTotal() {
    this.total = this.cartService.getTotal();
  }

  removeItem(productId: string) {
    this.cartService.removeFromCart(productId);
    this.calculateTotal();
  }

  clearCart() {
    if (confirm('Tem certeza que quer limpar o carrinho?')) {
      this.cartService.clearCart();
      this.cartItems = [];
      this.total = 0;
    }
  }

  goToCheckout() {
    if (this.cartItems.length === 0) {
      alert('Carrinho vazio!');
      return;
    }
    alert('Checkout - em desenvolvimento!');
    // Depois vamos implementar o checkout
  }

  goHome() {
    this.router.navigate(['/']);
  }
}