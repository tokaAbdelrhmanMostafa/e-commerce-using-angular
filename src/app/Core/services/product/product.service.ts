import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { baseUrl } from '../../contant/base';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  getProductetails(id: any) {
    throw new Error('Method not implemented.');
  }

  constructor(private http:HttpClient) { }
  getProduct():Observable<any> {
  return this.http.get(`${baseUrl.baseUrl}/products`)
  }
getSpecificProduct(id:string):Observable<any> {
  return this.http.get(`${baseUrl.baseUrl}/products/${id}`)
  }

  
}
