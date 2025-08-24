import { Pipe, PipeTransform } from '@angular/core';
import { products } from '../interface/products/products';

@Pipe({
  name: 'flter'
})
export class FlterPipe implements PipeTransform {

  transform(products:products[] , searchVal:string):products[] {
    return products.filter(product => {
      return product.title.toUpperCase().includes(searchVal.toUpperCase());
    }
    );
  }

}
