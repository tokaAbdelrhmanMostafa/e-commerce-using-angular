import { Component } from '@angular/core';
import { ProductService } from '../../../Core/services/product/product.service';
import { products } from '../../../shared/interface/products/products';
import { FlterPipe } from '../../../shared/pipes/flter.pipe';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../Core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  imports: [FlterPipe, FormsModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {

  SearchText: string = '';
  productList: products[] = [];

  constructor(
    private product: ProductService,
    private cart: CartService,
    private toaster: ToastrService
  ) {}

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.product.getProduct().subscribe({
      next: (data) => {
        console.log('📦 Products:', data);
        this.productList = data.data;
      },
      error: (err) => console.error('❌ Error loading products:', err)
    });
  }

  addProduct(productId: string) {
    console.log('🛒 Adding product:', productId);

    this.cart.addToCart(productId).subscribe({
      next: (res) => {
        console.log('✅ Added to cart:', res);
        this.toaster.success(res.message, 'Success');
      },
      error: (err) => {
        console.error('❌ Add to cart error:', err);
        this.toaster.error('فشل في إضافة المنتج', 'Error');
      }
    });
  }
}
