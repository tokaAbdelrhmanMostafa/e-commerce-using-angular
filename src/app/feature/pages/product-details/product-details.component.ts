import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../Core/services/product/product.service';
import { products } from '../../../shared/interface/products/products';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  
  id:any;
  productDeails!: products;
constructor(private route:Router  , private ActiveRoutes:ActivatedRoute , private product:ProductService){
  ActiveRoutes.params.subscribe(
    res=>{
      console.log(res)
      this.id=res['id']
    }
  )
}
ngOnInit():void{
  this.getDetails()
}
getDetails(){
  this.product.getSpecificProduct(this.id).subscribe({
    next:(res)=>{
console.log(res);
this.productDeails=res.data;
    }
  })
}
}
