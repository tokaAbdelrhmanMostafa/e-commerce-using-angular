import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../../Core/services/cart/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  cartId!:string;
  constructor(private active:ActivatedRoute ,private cart :CartService){
     active.params.subscribe({
     next:(res)=>{
console.log(res['cartId']);
this.cartId=res['cartId'];
     }
  
 })
  }
  
checkout:FormGroup=new FormGroup({
Details:new FormControl(null),

city:new FormControl(null),

tel:new FormControl(null),


})
onSubmit(){
  this.cart.checkout(this.cartId ,this.checkout.value).subscribe({
next:(res)=>{
console.log(res)
window.location.href=res.session.url;
}
  })
}
}
