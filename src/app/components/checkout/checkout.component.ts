import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  form: FormGroup;
  cartItems: any[] = [];
  total = 0;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private http: HttpClient,
    private router: Router
  ) {
    this.form = this.fb.group({
      // Dados pessoais
      customerName: ['', [Validators.required, Validators.minLength(3)]],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerPhone: ['', [Validators.required]],
      customerCpf: [''],

      // Endereço
      street: ['', [Validators.required]],
      number: ['', [Validators.required]],
      complement: [''],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    // Pega itens do carrinho
    this.cartService.getCart().subscribe(items => {
      this.cartItems = items;
      if (items.length === 0) {
        this.errorMessage = 'Carrinho vazio!';
      }
    });

    // Calcula total
    this.total = this.cartService.getTotal();
  }

  // Valida o formulário
  isFormValid(): boolean {
    return this.form.valid && this.cartItems.length > 0;
  }

  // Envia o pedido pro backend
  submitOrder() {
    if (!this.isFormValid()) {
      this.errorMessage = 'Preencha todos os campos obrigatórios';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    // Monta o objeto de pedido
    const orderData = {
      customer: {
        name: this.form.value.customerName,
        email: this.form.value.customerEmail,
        phone: this.form.value.customerPhone,
        cpf: this.form.value.customerCpf,
      },
      address: {
        street: this.form.value.street,
        number: this.form.value.number,
        complement: this.form.value.complement,
        city: this.form.value.city,
        state: this.form.value.state,
        zipCode: this.form.value.zipCode,
      },
      items: this.cartItems,
      subtotal: this.total,
      shipping: 0,
      total: this.total,
    };

    // Envia pro backend
    this.http.post('https://ecommerce-backend-qiy0.onrender.com/api/orders', orderData).subscribe({
      next: (response: any) => {
        this.loading = false;
        this.successMessage = `Pedido criado com sucesso! ID: ${response.order._id}`;
        
        // Limpa o carrinho
        this.cartService.clearCart();
        
        // Redireciona pra home após 3 segundos
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 3000);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error.error || 'Erro ao criar pedido';
      }
    });
  }

  goBack() {
    this.router.navigate(['/cart']);
  }
}