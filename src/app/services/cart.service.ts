import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<any[]>([]);
  public cartItems$ = this.cartItems.asObservable();

  constructor() {
    // Carrega carrinho do localStorage (se existir)
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartItems.next(JSON.parse(savedCart));
    }
  }

  // Adiciona item ao carrinho
  addToCart(product: any) {
    const current = this.cartItems.value;
    const existingItem = current.find(item => item._id === product._id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.next([...current, { ...product, quantity: 1 }]);
    }

    this.saveCart();
  }

  // Remove item do carrinho
  removeFromCart(productId: string) {
    const updated = this.cartItems.value.filter(item => item._id !== productId);
    this.cartItems.next(updated);
    this.saveCart();
  }

  // Limpa o carrinho
  clearCart() {
    this.cartItems.next([]);
    localStorage.removeItem('cart');
  }

  // Pega o carrinho
  getCart(): Observable<any[]> {
    return this.cartItems$;
  }

  // Salva carrinho no localStorage
  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems.value));
  }

  // Calcula total
  getTotal(): number {
    return this.cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
}