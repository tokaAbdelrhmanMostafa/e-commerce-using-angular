import { Component, OnInit ,} from '@angular/core';
import { CartService } from '../../../Core/services/cart/cart.service';
import { Cart } from '../../../shared/interface/products/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  totalPrice:number=0;
  cartList:Cart[]=[];
  cartId!:string;
constructor(private cart:CartService){}
getCart(){
  this.cart.getCart().subscribe({
    next:(res)=>{
      console.log(res);
      this.totalPrice=res.data.totalCartPrice;
      this.cartList=res.data.products;
      this.cartId=res.cartId;

    }
  })

}
updateCart(productId: string, count: number){
  this.cart.updateCart(productId, count).subscribe({
    next:(res)=>{
      console.log('cart updated')
this.totalPrice=res.data.totalCartPrice;
      this.cartList=res.data.products;
    }

  })
}
remove(productId: string){
this.cart.removeFromCart(productId).subscribe({
  next:(res)=>{
    this.totalPrice=res.data.totalCartPrice;
      this.cartList=res.data.products;
  }
})
}
clear(){
this.cart.clearCart().subscribe({
  next:(res)=>{
   this.getCart()
  }
})
}
ngOnInit():void{
this.getCart()
}
}
