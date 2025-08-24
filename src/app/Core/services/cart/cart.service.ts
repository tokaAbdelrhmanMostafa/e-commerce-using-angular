import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private baseUrl = `https://ecommerce.routemisr.com/api/v1/cart`;

  constructor(private http: HttpClient) { }

  // 📌 تجهيز الهيدر بالـ token
  private getAuthHeaders(): { headers: HttpHeaders } {
    // const token = localStorage.getItem('token');
    // if (!token) {
    //   throw new Error('❌ Token not found! User not logged in.');
    // }
    return {
      headers: new HttpHeaders({
        // token: token, // 👈 مهم: API بيستقبل "token" مش "Authorization"
        'Content-Type': 'application/json'
      })
    };
  }

  // 🛒 إضافة منتج للكارت
  addToCart(productId: string): Observable<any> {
    return this.http.post(
      this.baseUrl,
      { productId },
      this.getAuthHeaders()
    );
  }

  // 🛒 جلب محتويات الكارت
  getCart(): Observable<any> {
    return this.http.get(
      this.baseUrl,
      this.getAuthHeaders()
    );
  }

  // 🔄 تحديث عدد منتج في الكارت
  updateCart(productId: string, count: number): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/${productId}`,
      { count },
      this.getAuthHeaders()
    );
  }

  // ❌ حذف منتج من الكارت
  removeFromCart(productId: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}/${productId}`,
      this.getAuthHeaders()
    );
  }

  // 🧹 تفريغ الكارت بالكامل
  clearCart(): Observable<any> {
    return this.http.delete(
      this.baseUrl,
      this.getAuthHeaders()
    );
  }
checkout(id:any ,payload:any): Observable<any> {
  return this.http.post(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${id}?url=http://localhost:4200`,
    {shippingAdress:payload},
    this.getAuthHeaders()
  );
}
}
