import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { Writable } from 'node:stream';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
price:WritableSignal<number>=signal(100);
quantity:WritableSignal<number>=signal(90);
totalPrice:Signal<number>=computed(()=>this.price() * this.quantity())
changeTotalPrice(){
  console.log(this.totalPrice())
this.price.set(30)
    console.log(this.totalPrice())
}
}
